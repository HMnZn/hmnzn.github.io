const copyButton = document.querySelector("#copy-citation");
const citation = document.querySelector("#citation");
const copyStatus = document.querySelector("#copy-status");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyStatus.textContent = "已复制 BibTeX。";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "已选中文本，请手动复制。";
  }
});
