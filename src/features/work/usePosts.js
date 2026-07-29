import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../lib/collections';
import { createSocialPost } from '../../lib/models';

export function usePosts() {
  const { items, loading, upsert, remove } = useCollection(COLLECTIONS.SOCIAL_POSTS);

  const addPost = (data) => upsert(createSocialPost(data));

  const updatePost = (id, patch) => {
    const existing = items.find((p) => p.id === id);
    if (!existing) return;
    upsert({ ...existing, ...patch });
  };

  const deletePost = (id) => remove(id);

  return { posts: items, loading, addPost, updatePost, deletePost };
}
