/* Picture captions: in Markdown posts a caption is usually the short paragraph
   right after a paragraph that holds only an image. Mark it so it can be styled.
   Explicit <figcaption> and {: .caption} paragraphs are styled the same way. */
document.addEventListener('DOMContentLoaded', () => {
  const content = document.querySelector('.page__content');
  if (!content) return;
  const onlyImage = p => p.tagName === 'P' && p.textContent.trim() === '' &&
    p.querySelector('img') && [...p.children].every(c => c.tagName === 'IMG' || (c.tagName === 'A' && c.querySelector('img')) || c.tagName === 'BR');
  content.querySelectorAll('p').forEach(p => {
    if (!onlyImage(p)) return;
    p.classList.add('image-para');
    const next = p.nextElementSibling;
    if (next && next.tagName === 'P' && !onlyImage(next) && next.textContent.trim().length > 0 && next.textContent.trim().length < 450) {
      next.classList.add('caption');
    }
  });
});
