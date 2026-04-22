import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { LoadingButton } from '@mui/lab';
import { Avatar, Box, Button, Divider, Paper, Stack, TextField, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import type { PostComment } from '../types';
import { formatDateTime } from '../utils/format';

interface PostCommentsProps {
  comments: PostComment[];
  postId: string;
  submittingKey: string | null;
  onReply: (postId: string, parentCommentId: string | null, content: string) => Promise<void>;
}

interface CommentNodeProps {
  comment: PostComment;
  depth: number;
  postId: string;
  submittingKey: string | null;
  onReply: (postId: string, parentCommentId: string | null, content: string) => Promise<void>;
}

const CommentNode = ({ comment, depth, postId, onReply, submittingKey }: CommentNodeProps) => {
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState('');
  const replyKey = `${postId}:${comment.id}`;
  const isSubmitting = submittingKey === replyKey;
  const initials = useMemo(() => {
    const parts = comment.authorName.split(' ').filter(Boolean);
    return parts
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join('')
      .toUpperCase();
  }, [comment.authorName]);

  const handleSubmit = async () => {
    if (!replyText.trim()) {
      return;
    }

    await onReply(postId, comment.id, replyText.trim());
    setReplyText('');
    setShowReply(false);
  };

  return (
    <Stack spacing={2}>
      <Paper
        sx={{
          border: '1px solid rgba(148, 163, 184, 0.14)',
          borderRadius: 4,
          p: 2,
        }}
        variant="outlined"
      >
        <Stack direction="row" spacing={1.5}>
          <Avatar sx={{ bgcolor: 'primary.main', height: 36, width: 36 }}>{initials || 'AD'}</Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Stack
              alignItems={{ sm: 'center', xs: 'flex-start' }}
              direction={{ sm: 'row', xs: 'column' }}
              justifyContent="space-between"
              spacing={1}
            >
              <Box>
                <Typography fontWeight={700} variant="body2">
                  {comment.authorName}
                </Typography>
                <Typography color="text.secondary" variant="caption">
                  {comment.authorRole.replace('_', ' ')}
                </Typography>
              </Box>
              <Typography color="text.secondary" variant="caption">
                {formatDateTime(comment.createdAt)}
              </Typography>
            </Stack>
            <Typography mt={1.5} variant="body2">
              {comment.content}
            </Typography>

            <Button
              onClick={() => setShowReply((value) => !value)}
              size="small"
              startIcon={<ChatBubbleOutlineRoundedIcon />}
              sx={{ mt: 1 }}
            >
              Reply
            </Button>

            {showReply ? (
              <Stack direction={{ sm: 'row', xs: 'column' }} mt={1.5} spacing={1}>
                <TextField
                  fullWidth
                  multiline
                  minRows={2}
                  onChange={(event) => setReplyText(event.target.value)}
                  placeholder="Write a reply..."
                  size="small"
                  value={replyText}
                />
                <LoadingButton
                  loading={isSubmitting}
                  onClick={handleSubmit}
                  startIcon={<SendRoundedIcon />}
                  variant="contained"
                >
                  Send
                </LoadingButton>
              </Stack>
            ) : null}
          </Box>
        </Stack>
      </Paper>

      {comment.replies.length > 0 ? (
        <Stack
          spacing={2}
          sx={{
            borderLeft: depth < 2 ? '2px solid rgba(15, 118, 110, 0.18)' : 'none',
            ml: 2,
            pl: 2,
          }}
        >
          {comment.replies.map((reply) => (
            <CommentNode
              comment={reply}
              depth={depth + 1}
              key={reply.id}
              onReply={onReply}
              postId={postId}
              submittingKey={submittingKey}
            />
          ))}
        </Stack>
      ) : null}
    </Stack>
  );
};

export const PostComments = ({ comments, postId, onReply, submittingKey }: PostCommentsProps) => {
  if (!comments.length) {
    return (
      <Typography color="text.secondary" variant="body2">
        No comments yet. Start the conversation.
      </Typography>
    );
  }

  return (
    <Stack divider={<Divider flexItem />} spacing={2}>
      {comments.map((comment) => (
        <CommentNode
          comment={comment}
          depth={0}
          key={comment.id}
          onReply={onReply}
          postId={postId}
          submittingKey={submittingKey}
        />
      ))}
    </Stack>
  );
};
