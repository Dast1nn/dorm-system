import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import ImageRoundedIcon from '@mui/icons-material/ImageRounded'
import SendRoundedIcon from '@mui/icons-material/SendRounded'
import { LoadingButton } from '@mui/lab'
import {
	Alert,
	Box,
	Button,
	Card,
	CardContent,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Grid,
	IconButton,
	Stack,
	TextField,
	Typography,
} from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { FileUploadButton } from '../components/FileUploadButton'
import { PageHeader } from '../components/PageHeader'
import { PostComments } from '../components/PostComments'
import { postsService } from '../services/posts.service'
import { useUiStore } from '../store/uiStore'
import type { Post } from '../types'
import { formatDateTime } from '../utils/format'
import { getErrorMessage } from '../utils/http'

interface SelectedImage {
	file: File
	previewUrl: string
}

export const PostsPage = () => {
	const showSnackbar = useUiStore(state => state.showSnackbar)
	const [posts, setPosts] = useState<Post[]>([])
	const [loading, setLoading] = useState(true)
	const [submittingPost, setSubmittingPost] = useState(false)
	const [commentSubmittingKey, setCommentSubmittingKey] = useState<
		string | null
	>(null)
	const [error, setError] = useState<string | null>(null)
	const [postForm, setPostForm] = useState({ title: '', description: '' })
	const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([])
	const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({})

	// --- Состояния для редактирования и удаления ---
	const [editingPost, setEditingPost] = useState<Post | null>(null)
	const [editForm, setEditForm] = useState({ title: '', description: '' })
	const [submittingEdit, setSubmittingEdit] = useState(false)
	const [deletingPostId, setDeletingPostId] = useState<string | null>(null)

	const loadPosts = async () => {
		setLoading(true)

		try {
			const response = await postsService.getPosts()
			setPosts(response)
			setError(null)
		} catch (loadError) {
			setError(getErrorMessage(loadError, 'Unable to load posts.'))
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		void loadPosts()
	}, [])

	useEffect(
		() => () => {
			selectedImages.forEach(image => URL.revokeObjectURL(image.previewUrl))
		},
		[selectedImages],
	)

	const sortedPosts = useMemo(
		() =>
			[...posts].sort(
				(left, right) =>
					new Date(right.createdAt).getTime() -
					new Date(left.createdAt).getTime(),
			),
		[posts],
	)

	const handleSelectImages = (files: FileList) => {
		const nextItems = Array.from(files).map(file => ({
			file,
			previewUrl: URL.createObjectURL(file),
		}))

		setSelectedImages(current => [...current, ...nextItems])
	}

	const clearSelectedImages = () => {
		selectedImages.forEach(image => URL.revokeObjectURL(image.previewUrl))
		setSelectedImages([])
	}

	const handleCreatePost = async () => {
		if (!postForm.title.trim() || !postForm.description.trim()) {
			showSnackbar('Post title and description are required.', 'warning')
			return
		}

		setSubmittingPost(true)

		try {
			const photoUrls = await Promise.all(
				selectedImages.map(
					async image => (await postsService.uploadPostImage(image.file)).url,
				),
			)
			const createdPost = await postsService.createPost({
				description: postForm.description.trim(),
				photoUrls,
				title: postForm.title.trim(),
			})

			setPosts(current => [createdPost, ...current])
			setPostForm({ description: '', title: '' })
			clearSelectedImages()
			showSnackbar('Post published successfully.', 'success')
		} catch (submitError) {
			showSnackbar(
				getErrorMessage(submitError, 'Unable to publish post.'),
				'error',
			)
		} finally {
			setSubmittingPost(false)
		}
	}

	const replacePost = (updatedPost: Post) => {
		setPosts(current =>
			current.map(post => (post.id === updatedPost.id ? updatedPost : post)),
		)
	}

	const handleCommentSubmit = async (
		postId: string,
		parentCommentId: string | null,
		content: string,
	) => {
		if (!content.trim()) {
			showSnackbar('Comment content is required.', 'warning')
			return
		}

		const key = `${postId}:${parentCommentId ?? 'root'}`
		setCommentSubmittingKey(key)

		try {
			const updatedPost = await postsService.addComment(postId, {
				content,
				parentCommentId,
			})
			replacePost(updatedPost)
			setCommentDrafts(current => ({
				...current,
				[postId]: '',
			}))
			showSnackbar(
				parentCommentId
					? 'Reply posted successfully.'
					: 'Comment added successfully.',
				'success',
			)
		} catch (submitError) {
			showSnackbar(
				getErrorMessage(submitError, 'Unable to submit comment.'),
				'error',
			)
		} finally {
			setCommentSubmittingKey(null)
		}
	}

	// --- НОВЫЕ ХЕНДЛЕРЫ ДЛЯ EDIT И DELETE ---
	const handleOpenEdit = (post: Post) => {
		setEditingPost(post)
		setEditForm({ title: post.title, description: post.description })
	}

	const handleSaveEdit = async () => {
		if (!editingPost) return
		if (!editForm.title.trim() || !editForm.description.trim()) {
			showSnackbar('Post title and description are required.', 'warning')
			return
		}

		setSubmittingEdit(true)

		try {
			const updatedPost = await postsService.updatePost(editingPost.id, {
				title: editForm.title.trim(),
				description: editForm.description.trim(),
				photoUrls: editingPost.photoUrls, // Сохраняем старые фото
			})

			replacePost(updatedPost)
			showSnackbar('Post updated successfully.', 'success')
			setEditingPost(null)
		} catch (submitError) {
			showSnackbar(
				getErrorMessage(submitError, 'Unable to update post.'),
				'error',
			)
		} finally {
			setSubmittingEdit(false)
		}
	}

	const handleDeletePost = async (postId: string) => {
		if (
			!window.confirm(
				'Are you sure you want to delete this post? This action cannot be undone.',
			)
		) {
			return
		}

		setDeletingPostId(postId)

		try {
			await postsService.deletePost(postId)
			setPosts(current => current.filter(post => post.id !== postId))
			showSnackbar('Post deleted successfully.', 'success')
		} catch (deleteError) {
			showSnackbar(
				getErrorMessage(deleteError, 'Unable to delete post.'),
				'error',
			)
		} finally {
			setDeletingPostId(null)
		}
	}

	return (
		<Stack spacing={3}>
			<PageHeader
				title='Posts'
				subtitle='Publish announcements with images, preview uploads before sending, and keep discussions organized through nested replies.'
			/>

			{error ? <Alert severity='error'>{error}</Alert> : null}

			{/* ФОРМА СОЗДАНИЯ ПОСТА */}
			<Card>
				<CardContent sx={{ p: 3 }}>
					<Stack spacing={2.5}>
						<Typography variant='h6'>Create Announcement</Typography>
						<TextField
							label='Title'
							onChange={event =>
								setPostForm(current => ({
									...current,
									title: event.target.value,
								}))
							}
							value={postForm.title}
						/>
						<TextField
							label='Description'
							minRows={4}
							multiline
							onChange={event =>
								setPostForm(current => ({
									...current,
									description: event.target.value,
								}))
							}
							value={postForm.description}
						/>

						<Stack direction={{ sm: 'row', xs: 'column' }} spacing={1.5}>
							<FileUploadButton
								accept='image/*'
								label='Add images'
								multiple
								onFilesSelected={handleSelectImages}
							/>
							{selectedImages.length ? (
								<Button
									color='secondary'
									onClick={clearSelectedImages}
									startIcon={<DeleteOutlineRoundedIcon />}
									variant='outlined'
								>
									Clear images
								</Button>
							) : null}
						</Stack>

						{selectedImages.length ? (
							<Grid container spacing={2}>
								{selectedImages.map((image, index) => (
									<Grid
										item
										key={`${image.file.name}-${index}`}
										md={3}
										sm={4}
										xs={6}
									>
										<Box
											sx={{
												border: '1px solid rgba(148, 163, 184, 0.16)',
												borderRadius: 4,
												overflow: 'hidden',
												position: 'relative',
											}}
										>
											<Box
												alt={image.file.name}
												component='img'
												src={image.previewUrl}
												sx={{
													aspectRatio: '4 / 3',
													display: 'block',
													objectFit: 'cover',
													width: '100%',
												}}
											/>
											<Stack
												direction='row'
												justifyContent='space-between'
												px={1.5}
												py={1}
											>
												<Chip
													icon={<ImageRoundedIcon />}
													label={image.file.name}
													size='small'
												/>
												<Button
													color='error'
													onClick={() =>
														setSelectedImages(current => {
															const removed = current[index]
															if (removed) {
																URL.revokeObjectURL(removed.previewUrl)
															}
															return current.filter(
																(_, itemIndex) => itemIndex !== index,
															)
														})
													}
													size='small'
												>
													Remove
												</Button>
											</Stack>
										</Box>
									</Grid>
								))}
							</Grid>
						) : null}

						<Stack alignItems='flex-end'>
							<LoadingButton
								loading={submittingPost}
								onClick={handleCreatePost}
								startIcon={<SendRoundedIcon />}
								variant='contained'
							>
								Publish post
							</LoadingButton>
						</Stack>
					</Stack>
				</CardContent>
			</Card>

			{/* СПИСОК ПОСТОВ */}
			<Stack spacing={3}>
				{loading ? (
					<Alert severity='info'>Loading posts...</Alert>
				) : sortedPosts.length === 0 ? (
					<Alert severity='info'>No posts have been published yet.</Alert>
				) : (
					sortedPosts.map(post => (
						<Card key={post.id}>
							<CardContent sx={{ p: 3 }}>
								<Stack spacing={3}>
									<Stack spacing={1}>
										<Stack
											alignItems={{ sm: 'center', xs: 'flex-start' }}
											direction={{ sm: 'row', xs: 'column' }}
											justifyContent='space-between'
											spacing={1}
										>
											<Typography variant='h5'>{post.title}</Typography>

											<Stack direction='row' alignItems='center' spacing={1}>
												<Chip
													color='primary'
													label={post.audience}
													variant='outlined'
												/>

												{/* КНОПКИ РЕДАКТИРОВАНИЯ И УДАЛЕНИЯ */}
												<IconButton
													size='small'
													onClick={() => handleOpenEdit(post)}
													disabled={deletingPostId === post.id}
												>
													<EditRoundedIcon fontSize='small' />
												</IconButton>
												<IconButton
													size='small'
													color='error'
													onClick={() => handleDeletePost(post.id)}
													disabled={deletingPostId === post.id}
												>
													<DeleteOutlineRoundedIcon fontSize='small' />
												</IconButton>
											</Stack>
										</Stack>
										<Typography color='text.secondary' variant='body2'>
											Posted by {post.createdBy} on{' '}
											{formatDateTime(post.createdAt)}
										</Typography>
										<Typography variant='body1'>{post.description}</Typography>
									</Stack>

									{post.photoUrls.length ? (
										<Grid container spacing={2}>
											{post.photoUrls.map(photoUrl => (
												<Grid item key={photoUrl} md={4} sm={6} xs={12}>
													<Box
														alt={post.title}
														component='img'
														src={photoUrl}
														sx={{
															borderRadius: 4,
															display: 'block',
															height: 220,
															objectFit: 'cover',
															width: '100%',
														}}
													/>
												</Grid>
											))}
										</Grid>
									) : null}

									<Stack spacing={2}>
										<Typography variant='h6'>Discussion</Typography>
										<Stack
											direction={{ sm: 'row', xs: 'column' }}
											spacing={1.5}
										>
											<TextField
												fullWidth
												multiline
												minRows={2}
												onChange={event =>
													setCommentDrafts(current => ({
														...current,
														[post.id]: event.target.value,
													}))
												}
												placeholder='Add a comment...'
												value={commentDrafts[post.id] ?? ''}
											/>
											<LoadingButton
												loading={commentSubmittingKey === `${post.id}:root`}
												onClick={() =>
													handleCommentSubmit(
														post.id,
														null,
														(commentDrafts[post.id] ?? '').trim(),
													)
												}
												variant='contained'
											>
												Comment
											</LoadingButton>
										</Stack>

										<PostComments
											comments={post.comments}
											onReply={handleCommentSubmit}
											postId={post.id}
											submittingKey={commentSubmittingKey}
										/>
									</Stack>
								</Stack>
							</CardContent>
						</Card>
					))
				)}
			</Stack>

			{/* МОДАЛЬНОЕ ОКНО ДЛЯ РЕДАКТИРОВАНИЯ */}
			<Dialog
				maxWidth='sm'
				onClose={() => setEditingPost(null)}
				open={Boolean(editingPost)}
				fullWidth
			>
				<DialogTitle>Edit Announcement</DialogTitle>
				<DialogContent dividers>
					<Stack spacing={2.5}>
						<TextField
							fullWidth
							label='Title'
							onChange={event =>
								setEditForm(current => ({
									...current,
									title: event.target.value,
								}))
							}
							value={editForm.title}
						/>
						<TextField
							fullWidth
							label='Description'
							minRows={4}
							multiline
							onChange={event =>
								setEditForm(current => ({
									...current,
									description: event.target.value,
								}))
							}
							value={editForm.description}
						/>
					</Stack>
				</DialogContent>
				<DialogActions sx={{ px: 3, py: 2 }}>
					<Button onClick={() => setEditingPost(null)} variant='outlined'>
						Cancel
					</Button>
					<LoadingButton
						loading={submittingEdit}
						onClick={handleSaveEdit}
						variant='contained'
					>
						Save Changes
					</LoadingButton>
				</DialogActions>
			</Dialog>
		</Stack>
	)
}
