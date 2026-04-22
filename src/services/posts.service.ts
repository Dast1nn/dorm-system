import type {
	CreateCommentPayload,
	CreatePostPayload,
	Post,
	UploadedFile,
} from '../types'
import { buildRoleAwarePath } from '../utils/getPrefix'
import { api } from './api'

export const postsService = {
	async getPosts() {
		const response = await api.get<{ content: Post[] }>(
			buildRoleAwarePath('/posts'),
		)
		return response.data.content
	},

	async createPost(payload: CreatePostPayload) {
		const response = await api.post<Post>(buildRoleAwarePath('/posts'), payload)
		return response.data
	},

	async uploadPostImage(file: File) {
		const formData = new FormData()
		formData.append('file', file)

		const response = await api.post<UploadedFile>(
			buildRoleAwarePath('/post-images'),
			formData,
			{
				headers: {
					'Content-Type': 'multipart/form-data',
				},
			},
		)

		return response.data
	},

	async addComment(postId: string, payload: CreateCommentPayload) {
		const response = await api.post<Post>(
			buildRoleAwarePath(`/posts/${postId}/comments`),
			payload,
		)
		return response.data
	},
	async updatePost(postId: string, payload: CreatePostPayload) {
		const response = await api.put<Post>(
			buildRoleAwarePath(`/posts/${postId}`),
			payload,
		)
		return response.data
	},

	async deletePost(postId: string) {
		const response = await api.delete(buildRoleAwarePath(`/posts/${postId}`))
		return response.data
	},
}
