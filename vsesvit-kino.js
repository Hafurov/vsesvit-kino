
(function () {
    'use strict';

    if (window.vsesvit_kino_ready) return;
    window.vsesvit_kino_ready = true;

    var universes = [
        { title: 'Marvel', description: 'Залізна людина, Месники, Людина-павук та інші герої.' },
        { title: 'DC', description: 'Бетмен, Супермен, Джокер та інші герої.' },
        { title: 'Гаррі Поттер', description: 'Усі фільми чарівного світу Гаррі Поттера.' },
        { title: 'Форсаж', description: 'Усі частини легендарної франшизи.' },
        { title: 'Зоряні війни', description: 'Фільми та серіали всесвіту Star Wars.' },
        { title: 'Володар перснів', description: 'Середзем’я та його історії.' },
        { title: 'Парк Юрського періоду', description: 'Світ динозаврів.' },
        { title: 'Трансформери', description: 'Автоботи та десептикони.' }
    ];

    function MainScreen() {
        var html = $('<div class="full-start"></div>');

        this.create = function () {
            var content = $('<div class="items-line"></div>');

            html.append(
                $('<div class="full-start__title">🌌 ВСЕСВІТ КІНО</div>')
            );

            html.append(
                $('<div class="full-start__descr">Обирай свій улюблений кіновсесвіт</div>')
            );

            universes.forEach(function (item) {
                var card = $('<div class="selector" style="padding:18px;margin:8px;background:rgba(255,255,255,0.08);border-radius:12px;font-size:20px;"></div>');

                card.text('🎬  ' + item.title);

                card.on('hover:enter', function () {
                    Lampa.Activity.push({
                        url: '',
                        title: item.title,
                        component: 'vsesvit_kino_detail',
                        item: item,
                        page: 1
                    });
                });

                content.append(card);
            });

            html.append(content);

            return html;
        };

        this.start = function () {};
        this.render = function () { return html; };
        this.destroy = function () { html.remove(); };
    }

    function DetailScreen(object) {
        var item = object.item;
        var html = $('<div class="full-start"></div>');

        this.create = function () {
            html.append(
                $('<div class="full-start__title"></div>').text(item.title)
            );

            html.append(
                $('<div class="full-start__descr"></div>').text(item.description)
            );

            html.append(
                $('<div style="padding:20px;font-size:18px;"></div>')
                    .text('Каталог фільмів цього всесвіту буде наповнено на наступному етапі.')
            );

            return html;
        };

        this.start = function () {};
        this.render = function () { return html; };
        this.destroy = function () { html.remove(); };
    }

    function init() {
        Lampa.Component.add('vsesvit_kino_main', MainScreen);
        Lampa.Component.add('vsesvit_kino_detail', DetailScreen);

        var open = function () {
            Lampa.Activity.push({
                url: '',
                title: 'Всесвіт кіно',
                component: 'vsesvit_kino_main',
                page: 1
            });
        };

        if (Lampa.Menu && Lampa.Menu.addButton) {
            Lampa.Menu.addButton(
                '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M18 3H6v2H3v14h18V5h-3V3zM8 5h2v2H8V5zm6 0h2v2h-2V5zM5 9h14v8H5V9z"/></svg>',
                'Всесвіт кіно',
                open
            );
        } else {
            var button = $('<li class="menu__item selector"><div class="menu__ico">🎬</div><div class="menu__text">Всесвіт кіно</div></li>');
            button.on('hover:enter', open);
            $('.menu .menu__list').eq(0).append(button);
        }
    }

    if (window.appready) {
        init();
    } else {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') init();
        });
    }

})();
