
(function () {
    'use strict';

    if (window.vsesvit_kino_loaded) return;
    window.vsesvit_kino_loaded = true;

    var manifest = {
        type: 'other',
        version: '0.1.0',
        name: 'Всесвіт кіно',
        description: 'Український кіновсесвіт для Lampa'
    };

    function init() {
        if (!window.Lampa) return;

        Lampa.Noty.show(
            'Всесвіт кіно: плагін успішно підключено!'
        );

        console.log('Всесвіт кіно 0.1.0 запущено');
    }

    if (window.Lampa) {
        init();
    } else {
        document.addEventListener('lampa_ready', init);
    }
})();
