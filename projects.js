/* ============================================================
   TUS PROYECTOS — este es el único archivo que hace falta editar.

   Cada proyecto:
     slug   → nombre de la carpeta de imágenes (img/<slug>/01.jpg, 02.jpg…)
     title  → título que se ve en grande
     tags   → línea corta debajo del título (separada con " · ")
     cat    → carpeta a la que pertenece: 'fadu' | 'trabajo' | 'personal'
     year   → año (opcional)
     color  → color del proyecto (hex): tiñe el brillo y la barra de progreso
     cover  → portada, vertical 3:4 (por ejemplo 900×1200)
     slides → el contenido del proyecto, de arriba hacia abajo (se ve como en Behance: se scrollea).
              Cada elemento es una PLANTILLA. Copiá la que necesites:

                'img/<slug>/01.jpg'                                  → una imagen (se ve entera)
                ['img/<slug>/02.jpg', 'img/<slug>/03.jpg']           → fila: 2, 3 o 4 imágenes lado a lado
                { grid: ['a.jpg', 'b.jpg', 'c.jpg', 'd.jpg', 'e.jpg', 'f.jpg'], cols: 3 }
                                                                     → grilla con la cantidad de columnas que quieras
                { title: 'El proceso', text: 'Un párrafo…' }        → bloque de texto (dejá una línea vacía para otro párrafo)
                { image: 'img/<slug>/04.jpg', caption: 'Epígrafe' }  → imagen con epígrafe
                { full: 'img/<slug>/05.jpg' }                        → imagen a todo el ancho de la pantalla, de borde a borde
                'img/<slug>/video.mp4'                               → video propio (se reproduce solo, sin sonido y en loop)
                { embed: '<url del iframe>', ratio: '16/9' }        → diseño o video embebido (Adobe Express, Drive: ratio '9/16' si es vertical)
                { reel: 'https://www.instagram.com/reel/…/' }        → reel de Instagram  ·  { ig: 'https://www.instagram.com/p/…/' } → post

     gap    → (opcional) espacio entre bloques: 0 para que queden pegados como en muchos casos de Behance, o un número en px
     layout → (opcional) 'slides' para ver ese proyecto con láminas horizontales, como antes
     info   → (opcional) el texto del comienzo del proyecto:
              { text: 'Qué era, qué hiciste, cómo lo pensaste…', product: 'Qué es el producto (opcional)', image: 'img/<slug>/moodboard.jpg (opcional, va al lado del texto)', imageLabel: 'Moodboard', role: 'Diseño e ilustración', tools: 'Illustrator · Photoshop' }

   Para sumar un proyecto: copiá un bloque, cambiá los datos y guardá tus imágenes en img/<slug>/.
   Para ocultar uno: borralo o ponele  hidden: true.
   ============================================================ */
window.PORTFOLIO = {
  categories: [
    { id: 'fadu', name: 'FADU' },
    { id: 'trabajo', name: 'Trabajo' },
    { id: 'personal', name: 'Personales' },   // aparece solo cuando tenga proyectos
  ],
  projects: [
    { slug: 'nativo', title: 'Centro nativo', tags: 'Community management · Diseño gráfico · Ilustración', cat: 'trabajo', year: '', color: '#a2bc14', cover: 'img/nativo.jpg',
      slides: [{ grid: ['img/nativo/placas/dic-02.jpg', 'img/nativo/placas/dic-03.jpg', 'img/nativo/placas/dic-04.jpg'], cols: 3 }, { grid: ['img/nativo/placas/dic-05.jpg', 'img/nativo/placas/dic-06.jpg', 'img/nativo/placas/dic-07.jpg'], cols: 3 }, { grid: ['img/nativo/placas/suelo-01.jpg', 'img/nativo/placas/suelo-02.jpg', 'img/nativo/placas/suelo-03.jpg'], cols: 3 }, { grid: ['img/nativo/placas/suelo-04.jpg', 'img/nativo/placas/suelo-05.jpg', 'img/nativo/placas/suelo-06.jpg'], cols: 3 }, { grid: ['img/nativo/placas/suelo-07.jpg', 'img/nativo/placas/suelo-08.jpg', 'img/nativo/placas/suelo-09.jpg'], cols: 3 }, { grid: ['img/nativo/placas/revina-01.jpg', 'img/nativo/placas/revina-02.jpg', 'img/nativo/placas/revina-03.jpg'], cols: 3 }, { grid: ['img/nativo/placas/revina-04.jpg', 'img/nativo/placas/revina-05.jpg', 'img/nativo/placas/revina-06.jpg'], cols: 3 }, { grid: ['img/nativo/placas/revina-07.jpg', 'img/nativo/placas/revina-08.jpg', 'img/nativo/placas/revina-09.jpg'], cols: 3 }, { grid: ['img/nativo/placas/revina-10.jpg', 'img/nativo/placas/revina-11.jpg'], cols: 2 }, { grid: ['img/nativo/placas/mate-01.jpg', 'img/nativo/placas/mate-02.jpg', 'img/nativo/placas/mate-03.jpg'], cols: 3 }, { grid: ['img/nativo/placas/mate-04.jpg', 'img/nativo/placas/mate-05.jpg', 'img/nativo/placas/mate-06.jpg'], cols: 3 }, { grid: ['img/nativo/placas/mate-07.jpg', 'img/nativo/placas/mate-08.jpg', 'img/nativo/placas/mate-09.jpg'], cols: 3 }, { grid: ['img/nativo/placas/mate-10.jpg', 'img/nativo/placas/mate-11.jpg'], cols: 2 }, { grid: ['img/nativo/placas/miya-01.jpg', 'img/nativo/placas/miya-02.jpg', 'img/nativo/placas/miya-03.jpg'], cols: 3 }, { grid: ['img/nativo/placas/miya-04.jpg', 'img/nativo/placas/miya-05.jpg', 'img/nativo/placas/miya-06.jpg'], cols: 3 }, { grid: ['img/nativo/placas/miya-07.jpg', 'img/nativo/placas/miya-08.jpg'], cols: 2 }, { grid: ['img/nativo/nuevo/picaflor.jpg', 'img/nativo/nuevo/palo-borracho.jpg'], cols: 2 }, { grid: ['img/nativo/placas/thays-01.jpg', 'img/nativo/placas/thays-02.jpg', 'img/nativo/placas/thays-03.jpg', 'img/nativo/placas/thays-04.jpg'], cols: 4 }, { grid: ['img/nativo/placas/thays-05.jpg', 'img/nativo/placas/thays-06.jpg', 'img/nativo/placas/thays-07.jpg', 'img/nativo/placas/thays-08.jpg'], cols: 4 }, { grid: ['img/nativo/placas/thays-09.jpg', 'img/nativo/placas/thays-10.jpg', 'img/nativo/placas/thays-11.jpg'], cols: 3 }, { grid: ['img/nativo/placas/vereda-01.jpg', 'img/nativo/placas/vereda-02.jpg', 'img/nativo/placas/vereda-04.jpg', 'img/nativo/placas/vereda-03.jpg'], cols: 4 }, 'img/nativo/01.jpg', 'img/nativo/02.jpg', 'img/nativo/03.gif', 'img/nativo/04.gif', 'img/nativo/05.jpg', 'img/nativo/06.jpg', 'img/nativo/07.gif', { title: 'Community management', text: 'El contenido orgánico de la cuenta, con fotos y novedades del día a día del vivero, no venía funcionando: había que encontrar otra forma de generar contenido y de acercar gente nueva.\n\nAhí se me ocurrió contarlo desde la ilustración. La idea fue poner en valor lo educativo y lo entretenido para divulgar información sobre las especies nativas de Argentina que mucha gente no conoce: reels con el tono de un documental, pero pensados para que se disfruten, siempre con fuentes citadas, para que más gente se anime a plantar nativas y a cuidar la biodiversidad.\n\nLlevo la cuenta completa: planifico el contenido, escribo los guiones, ilustro, animo y edito los reels.' }, { title: 'Resultados', stats: [['48 → 18.114', 'personas siguiendo la cuenta en diez semanas'], ['1,5 millones', 'de visualizaciones'], ['109 mil', 'interacciones: me gusta, comentarios, guardados y compartidos'], ['81.950', 'cuentas que interactuaron con el contenido'], ['11.045', 'veces que se compartieron los reels'], ['56', 'publicaciones (37 reels y 19 carruseles) y 59 historias']], note: 'Instagram, datos de Metricool. Seguidores y visualizaciones, del 28 de septiembre al 7 de diciembre de 2026; el resto, hasta el 29 de noviembre.' }, { title: 'Los reels más vistos', text: 'El del picaflor llegó a 238.053 reproducciones y se compartió 5.039 veces. El del palo borracho, «el árbol que fabrica su propio algodón», sumó 227.502. Los dos se publicaron el 13 y el 14 de noviembre: en esa semana la cuenta pasó de unos 200 a más de 7.700 seguidores.' }, ['img/nativo/reel-picaflores.mp4', 'img/nativo/reel-palo-borracho.mp4'], { profile: 'https://www.instagram.com/centro_nativo/' }], info: { text: 'Promover conciencia ambiental desde fuentes confiables. Contenido con estilo documental para que más gente conozca las especies nativas y ayude a cuidar la biodiversidad de Argentina, un tema del que se habla muy poco.', role: 'Community manager y diseñadora gráfica · Gestión integral de la cuenta' } },

    { slug: 'guess', hidden: true, title: 'Guess', tags: 'Motion · Placas', cat: 'fadu', year: '', color: '#376e66', cover: 'img/guess.jpg',
      slides: ['img/guess/01.gif', 'img/guess/02.jpg', ['img/guess/03a.png', 'img/guess/03b.png', 'img/guess/03c.png'], 'img/guess/04.jpg'], info: null },

    { slug: 'remera', hidden: true, title: 'Remera', tags: 'Ilustración · Estampado', cat: 'trabajo', year: '', color: '#ff7300', cover: 'img/remera.jpg',
      slides: ['img/remera/01.jpg'], info: null },

    { slug: 'abu', hidden: true, title: 'abu', tags: 'Identidad · Packaging', cat: 'trabajo', year: '', color: '#4b1030', cover: 'img/abu.jpg',
      slides: ['img/abu/08.jpg', 'img/abu/02.jpg', 'img/abu/05.jpg', 'img/abu/09.jpg', 'img/abu/10.jpg'],
      info: { text: 'Crear la identidad y el packaging de abu, una marca de gomitas para el sistema linfático pensada para adultos mayores. El desafío era hablarle a ese público sin caer en lo clínico ni en lo aburrido: los abuelos siempre están buscando que alguien los ayude, y abu es la respuesta, con picardía, ternura, autonomía y honestidad. El envase está inspirado en las carameleras antiguas y, con su «Movete un poco», invita a dejar la vida sedentaria atrás.', product: 'Gomitas sin azúcar que ayudan a evitar la linfa lenta y la retención de líquidos: dos por día para un drenaje correcto.', role: 'Identidad · Packaging', image: 'img/abu/07.jpg', imageLabel: 'Moodboard' } },

    { slug: 'peak', hidden: true, title: 'Estoy en mi peak', tags: 'Sistema de identidad visual · Playlist', cat: 'fadu', year: '', color: '#ff48be', cover: 'img/peak.jpg',
      slides: ['img/peak/01.jpg', 'img/peak/02.jpg', 'img/peak/03.jpg', 'img/peak/04.jpg', 'img/peak/05.jpg', 'img/peak/06.jpg', 'img/peak/07.jpg', 'img/peak/08.jpg', 'img/peak/09.jpg'],
      info: { text: 'Un sistema de identidad visual construido a partir de una playlist de Bad Bunny. Cada canción se vuelve una pieza: tarjetones con su código de Spotify, stickers, afiche, tríptico y sobre, unidos por la misma paleta, el collage y la tipografía.', role: 'Identidad visual · Ilustración · Diseño editorial' } },

    { slug: 'tag', hidden: true, title: 'Tag', tags: 'Identidad · Festival', cat: 'fadu', year: '', color: '#dbae03', cover: 'img/tag.jpg',
      slides: ['img/tag/01.jpg', 'img/tag/02.jpg', 'img/tag/03.jpg', 'img/tag/04.jpg', 'img/tag/05.jpg', 'img/tag/06.jpg', 'img/tag/07.jpg', 'img/tag/08.jpg', 'img/tag/09.jpg'], info: null },

    { slug: 'postales', hidden: true, title: 'Postales tipográficas', tags: 'Tipografía · Editorial', cat: 'fadu', year: '', color: '#376e66', cover: 'img/postales.jpg',
      slides: ['img/postales/01.jpg', 'img/postales/02.jpg', 'img/postales/03.jpg', 'img/postales/04.jpg', 'img/postales/05.jpg', 'img/postales/06.jpg', 'img/postales/07.jpg', 'img/postales/08.jpg', 'img/postales/09.jpg', 'img/postales/10.jpg', 'img/postales/11.jpg', 'img/postales/12.jpg', 'img/postales/13.jpg', 'img/postales/14.jpg'], info: null },

    { slug: 'infografia', hidden: true, title: 'Infografía Longinotti', tags: 'Infografía · Datos', cat: 'fadu', year: '', color: '#5a2581', cover: 'img/infografia.jpg',
      slides: ['img/infografia/01.jpg', 'img/infografia/02.jpg'], info: null },

    { slug: 'luzbrambilla', hidden: true, title: 'Luz Brambilla', tags: 'Dirección de fotografía · Social media', cat: 'trabajo', year: '', color: '#ff2e8a', cover: 'img/luzbrambilla.jpg',
      slides: ['img/luzbrambilla/01.jpg', 'img/luzbrambilla/02.jpg', 'img/luzbrambilla/03.jpg', 'img/luzbrambilla/04.png', 'img/luzbrambilla/05.jpg', 'img/luzbrambilla/06.jpg', 'img/luzbrambilla/07.jpg', 'img/luzbrambilla/08.jpg', 'img/luzbrambilla/09.jpg', 'img/luzbrambilla/10.jpg', 'img/luzbrambilla/11.jpg', 'img/luzbrambilla/12.jpg', 'img/luzbrambilla/13.jpg', 'img/luzbrambilla/14.jpg', 'img/luzbrambilla/15.jpg', 'img/luzbrambilla/16.jpg', 'img/luzbrambilla/17.jpg', 'img/luzbrambilla/18.jpg', 'img/luzbrambilla/19.jpg', 'img/luzbrambilla/20.jpg'], info: null },

    { slug: 'nuveo', title: 'Nuveo', tags: 'Fotoproducto · Generación de imágenes con IA', cat: 'trabajo', year: '', color: '#4a7a96', cover: 'img/nuveo.jpg',
      slides: ['img/nuveo/01.jpg', 'img/nuveo/02.jpg', 'img/nuveo/03.jpg', 'img/nuveo/04.jpg', 'img/nuveo/05.jpg', 'img/nuveo/gif-abdomen.gif', 'img/nuveo/06.jpg', 'img/nuveo/07.jpg', 'img/nuveo/08.jpg', 'img/nuveo/09.jpg', 'img/nuveo/10.jpg', 'img/nuveo/11.jpg', 'img/nuveo/12.jpg', 'img/nuveo/13.jpg', 'img/nuveo/14.jpg', 'img/nuveo/15.jpg', 'img/nuveo/16.jpg', 'img/nuveo/17.jpg', 'img/nuveo/18.jpg', 'img/nuveo/19.jpg', 'img/nuveo/20.jpg', 'img/nuveo/21.jpg', 'img/nuveo/22.jpg', 'img/nuveo/23.jpg', 'img/nuveo/24.jpg', 'img/nuveo/gif-abdomengluteos.gif', 'img/nuveo/30.jpg', 'img/nuveo/31.jpg', 'img/nuveo/32.jpg', 'img/nuveo/33.jpg', 'img/nuveo/34.jpg'], info: null },

    { slug: 'chandrayoga', hidden: true, title: 'Chandra Yoga', tags: 'Diseño editorial · Social media', cat: 'trabajo', year: '', color: '#d6301f', cover: 'img/chandrayoga.jpg',
      slides: ['img/chandrayoga/01.gif', 'img/chandrayoga/02.jpg', 'img/chandrayoga/03.jpg', 'img/chandrayoga/04.jpg', 'img/chandrayoga/05.jpg', 'img/chandrayoga/06.jpg', 'img/chandrayoga/07.jpg'],
      info: { text: 'La identidad de Chandra Yoga era en blanco y negro: le sumé color. Con esa nueva paleta diseñé el folleto, lo preparé para impresión y después lo adapté a social media: logo animado, placas para el feed de Instagram e historias.', role: 'Color para la identidad visual · Diseño del folleto · Preparación para impresión · Adaptación a social media' } },

    { slug: 'laferrere', hidden: true, title: 'Deportivo Laferrere', tags: 'Fotografía deportiva · Reel', cat: 'trabajo', year: '', color: '#1f7a3e', cover: 'img/laferrere.jpg',
      slides: ['img/laferrere/01.jpg', { reel: 'https://www.instagram.com/reel/DeNuAvdxv05/' }, 'img/laferrere/entrada-a-la-cancha.mp4', 'img/laferrere/festejos.mp4', 'img/laferrere/02.jpg', 'img/laferrere/03.jpg', 'img/laferrere/04.jpg', 'img/laferrere/05.jpg', 'img/laferrere/06.jpg', 'img/laferrere/07.jpg', 'img/laferrere/08.jpg'],
      info: { text: 'Fotografié al equipo de vóley del Club Deportivo Laferrere durante la entrada en calor, los partidos y los festejos, y edité el reel para sus redes.', role: 'Fotografía · Edición de reel', tools: 'iPhone 15 Pro' } },

    { slug: 'lamatanza', hidden: true, title: 'Municipio de La Matanza', tags: 'Diseño gráfico institucional · Social media', cat: 'trabajo', year: '', color: '#293e75', cover: 'img/lamatanza.jpg',
      slides: ['img/lamatanza/01.jpg', 'img/lamatanza/02.jpg', 'img/lamatanza/03.jpg', 'img/lamatanza/04.jpg', 'img/lamatanza/05.jpg', 'img/lamatanza/06.jpg', 'img/lamatanza/09.jpg', ['img/lamatanza/07-1.jpg', 'img/lamatanza/07-2.jpg', 'img/lamatanza/07-3.jpg', 'img/lamatanza/07-4.jpg'], ['img/lamatanza/08-1.jpg', 'img/lamatanza/08-2.jpg', 'img/lamatanza/08-3.jpg'], 'img/lamatanza/viveros-carrusel.mp4', 'img/lamatanza/jornada-plantacion-las-estrellas.mp4', 'img/lamatanza/jornada-forestacion-escuela.mp4', { embed: 'https://new.express.adobe.com/embedLink/urn:aaid:sc:US:df95390a-dc4d-507e-b55b-791653a440aa?promoid=Y69SGM5H&sdid=C4SZ2FYJ&mv=other', ratio: '16/9' }, { ig: 'https://www.instagram.com/p/Ddb0ixclLJn/' }, { ig: 'https://www.instagram.com/p/DdrU-2ulD5H/' }, { ig: 'https://www.instagram.com/p/Dd1kKDJlLaK/' }],
      info: { text: 'Piezas de comunicación ambiental para las redes del Municipio de La Matanza: convocatorias a plantaciones y jornadas, coberturas de eventos y carruseles informativos, diseñadas bajo las directrices de la identidad visual institucional del municipio.', role: 'Diseño gráfico institucional bajo directrices de marca · Social media' } },
  ],
  /* ARCHIVO — la sección del final con todos los trabajos (incluidos los de Behance).
     Cada placa: title, tags (rubro, separado con " · "), cover (img/archivo/<nombre>.jpg, horizontal como en Behance),
     link (Behance, o '#<slug>' para abrir un proyecto de arriba) y color (el brillo al pasar el mouse).
     Para sumar uno: copiá una línea. Para sacarlo: borrala. */
  archive: [
    { title: 'Chandra Yoga', tags: 'Diseño editorial · Social media', cover: 'img/archivo/chandra.jpg', link: 'https://www.behance.net/gallery/257061163/Chandra', color: '#d6301f' },
    { title: 'Tag', tags: 'Identidad · Festival de arte urbano', cover: 'img/archivo/tag-festival.jpg', link: 'https://www.behance.net/gallery/236505051/Tag-Festival-de-Arte-Urbano', color: '#dbae03' },
    { title: 'Typezine', tags: 'Editorial · Tipografía', cover: 'img/archivo/typezine.jpg', link: 'https://www.behance.net/gallery/255676069/Typezine-longinotti-2', color: '#c8102e' },
    { title: 'Luz Brambilla Espacio de Arte', tags: 'Social media · Dirección de fotografía', cover: 'img/archivo/estudio-de-arte.jpg', link: 'https://www.behance.net/gallery/253653785/Social-Media-Estudio-de-Arte', color: '#ff2e8a' },
    { title: 'Centro nativo', tags: 'Social media · Ilustración', cover: 'img/archivo/centro-nativo.jpg', link: 'https://www.behance.net/gallery/253337783/Social-Media-Centro-Nativo', color: '#a2bc14' },
    { title: 'Esquemática', tags: 'Tipografía · Infografía', cover: 'img/archivo/esquematica.jpg', link: 'https://www.behance.net/gallery/247394225/Esquematica-Typo-2-Longinotti', color: '#5a2581' },
    { title: 'Hyperfuente Vivae', tags: 'Diseño tipográfico', cover: 'img/archivo/hyperfuente-vivae.jpg', link: 'https://www.behance.net/gallery/247392877/Hyperfuente-Vivae-Tipo-2-Longinotti', color: '#3b5bdb' },
    { title: 'Color devices', tags: 'Morfología · Color', cover: 'img/archivo/color-devices.jpg', link: 'https://www.behance.net/gallery/246173263/Color-devices-Morfo-2-Longinotti', color: '#c2447a' },
    { title: 'Guess', tags: 'Motion · Music video teaser', cover: 'img/archivo/guess.jpg', link: 'https://www.behance.net/gallery/243340195/GUESS-Music-Video-Teaser', color: '#376e66' },
    { title: 'Registros', tags: 'Morfología · Editorial', cover: 'img/archivo/registros.jpg', link: 'https://www.behance.net/gallery/220866957/Registros-Morfologia-2-Longinotti', color: '#4d4d4d' },
    { title: 'Fanzine tipográfico', tags: 'Tipografía · Fanzine', cover: 'img/archivo/fanzine-tipografia.jpg', link: 'https://www.behance.net/gallery/215600871/Fanzine-Tipografia-1-Catedra-Cosgaya', color: '#2a12ff' },
    { title: 'Postales tipográficas', tags: 'Tipografía · Editorial', cover: 'img/archivo/postales-tipograficas.jpg', link: 'https://www.behance.net/gallery/209945921/Postales-tipograficas-Catedra-Cosgaya', color: '#376e66' },
    { title: 'Estoy en mi peak', tags: 'Identidad · Playlist de Bad Bunny', cover: 'img/archivo/playlist-bad-bunny.jpg', link: 'https://www.behance.net/gallery/186969813/Playlist-de-Bad-Bunny-Gabriele-1', color: '#ff48be' },
    { title: 'Sistema de publicaciones', tags: 'Morfología · Sistema editorial', cover: 'img/archivo/sistema-publicaciones.jpg', link: 'https://www.behance.net/gallery/188238815/Sistema-de-Publicaciones-Morfo-1-Longinotti', color: '#7a5c3e' },
    { title: 'Desplegable tipográfico', tags: 'Tipografía · Desplegable', cover: 'img/archivo/desplegable-tipografico.jpg', link: 'https://www.behance.net/gallery/187351449/Desplegable-tipografico-Gabriele-1', color: '#6b6b6b' },
    { title: 'Nuveo', tags: 'Fotoproducto · Imágenes con IA', cover: 'img/nuveo.jpg', link: '#nuveo', color: '#4a7a96' },
  ],
};
