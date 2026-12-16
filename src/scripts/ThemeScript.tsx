// Resolve the saved theme before the page paints, including static exports.
export function ThemeScript() {
  return (
    <script dangerouslySetInnerHTML={{ __html: `
      (function () {
        var theme = 'dark';
        try { if (localStorage.getItem('theme') === 'light') theme = 'light'; } catch (e) {}
        document.documentElement.dataset.theme = theme;
        document.documentElement.classList.toggle('dark', theme === 'dark');
      })();
    ` }} />
  );
}
