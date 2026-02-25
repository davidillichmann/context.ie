tailwind.config = {
  theme: {
    extend: {
      colors: {
        accent:  '#00808a',
        brand:   '#111827',
        canvas:  '#f5f7fa',
        error:   '#c0392b',
        ink:     '#1c2533',
        muted:   '#607070',
        rim:     '#d0d7de',
      },
      boxShadow: {
        'focus-ring': '0 0 0 3px rgba(0,128,138,0.15)',
        'card':       '0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.05)',
        'dropdown':   '0 4px 12px rgba(0,0,0,0.08)',
        'btn-hover':  '0 4px 12px rgba(0,128,138,0.3)',
      },
      animation: {
        'file-in':       'fileIn .15s ease both',
        'file-progress': 'fileProgress 1.3s cubic-bezier(.4,0,.2,1) forwards',
        'fade-in':       'fadeIn .2s ease both',
      },
      keyframes: {
        fileIn: {
          'from': { opacity: '0', transform: 'translateY(-4px)' },
          'to':   { opacity: '1', transform: 'translateY(0)' },
        },
        fileProgress: {
          'from': { width: '0%' },
          'to':   { width: '100%' },
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to':   { opacity: '1' },
        },
      },
    }
  }
}
