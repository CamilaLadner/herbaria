export default function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            const theme = localStorage.getItem('theme');
            if (theme === 'dark') {
              document.documentElement.classList.add('dark');
            }
            var root = document.documentElement;
            root.classList.add('js');
            setTimeout(function () {
              if (!root.dataset.reveal) root.classList.remove('js');
            }, 2500);
          })();
        `,
      }}
    />
  );
}

