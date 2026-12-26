export const calculateReadTime = (markdownContent: string): number => {
  // Remove markdown images and links to avoid counting URLs/alt text as words
  const textOnly = markdownContent.replace(/!\[.*?\]\(.*?\)/g, '').replace(/\[.*?\]\(.*?\)/g, '');
  const wordCount = textOnly.split(/\s+/).filter(Boolean).length;
  const wordsPerMinute = 238; // Average reading speed
  return Math.ceil(wordCount / wordsPerMinute);
};
