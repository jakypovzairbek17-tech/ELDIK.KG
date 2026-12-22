/** Articles for the news section, /news and /news/:id. Each block: [heading, paragraph] in RU / KY / EN. */
import { img } from './images.js';

export const ARTICLES = [
  {
    id: 'ustanovka', date: '12.12.2026', tag: 'Статья', img: img('laxihub'), cat: 'Видеонаблюдение',
    title: 'С чего начать установку видеонаблюдения',
    ru: { lead: 'Перед покупкой камер ответьте на три вопроса: что снимать, где будет питание и куда писать видео.', body: [
      ['Места для камер', 'Начните со входа, ворот, двора и кассы. Камеру вешайте так, чтобы лицо входящего было видно спереди, а не только макушка.'],
      ['Связь и питание', 'Wi‑Fi камера удобна в доме рядом с роутером. Там, где интернета нет, подойдёт 4G камера с SIM‑картой. Для нескольких камер надёжнее кабель и регистратор.'],
      ['Где хранить записи', 'Для одной‑двух камер хватит карты памяти. Для четырёх и более нужен регистратор с жёстким диском.'] ] },
    ky: { lead: 'Камера сатып алаардан мурун үч суроого жооп бериңиз: эмнени тартасыз, ток кайдан келет жана видео кайда жазылат.', body: [
      ['Камера коюлуучу жерлер', 'Кире бериштен, дарбазадан, короодон жана кассадан баштаңыз. Камераны кирген адамдын төбөсү эмес, жүзү алдынан көрүнгөндөй илиңиз.'],
      ['Байланыш жана ток', 'Wi‑Fi камера роутерге жакын үйдө ыңгайлуу. Интернет жок жерге SIM‑картасы бар 4G камера туура келет. Бир нече камера үчүн кабель менен регистратор ишенимдүү.'],
      ['Жазуу кайда сакталат', 'Бир‑эки камерага эс тутум картасы жетет. Төрт жана андан көп камерага катуу дискиси бар регистратор керек.'] ] },
    en: { lead: 'Before buying cameras, answer three questions: what to record, where the power comes from and where the video is stored.', body: [
      ['Camera spots', 'Start with the entrance, gate, yard and till. Mount the camera so it sees a visitor’s face from the front, not just the top of the head.'],
      ['Connection and power', 'A Wi‑Fi camera suits a home near the router. Without internet, use a 4G camera with a SIM card. For several cameras a cable and recorder are more reliable.'],
      ['Storing video', 'A memory card is enough for one or two cameras. Four or more need a recorder with a hard drive.'] ] },
  },
  {
    id: '4-ili-8-mp', date: '05.12.2026', tag: 'Статья', img: img('dahua-bullet'), cat: 'Видеонаблюдение',
    title: 'Как выбрать камеру для частного дома: 4 Мп или 8 Мп',
    ru: { lead: 'Больше мегапикселей — больше деталей, но и больше места на диске.', body: [
      ['Когда хватит 4 Мп', 'Для двора, входной двери и небольшой комнаты 4 Мп обычно достаточно.'],
      ['Когда нужны 8 Мп', 'Если нужно разглядеть лица или номера издалека на широкой территории, берите 8 Мп или камеру с зумом.'],
      ['Что ещё важно', 'Ночное видение, защита от влаги для улицы и хороший объектив значат не меньше, чем мегапиксели.'] ] },
    ky: { lead: 'Мегапиксель көп болсо, майда нерселер жакшы көрүнөт, бирок дискте орун да көп ээлейт.', body: [
      ['4 Мп качан жетет', 'Короо, кире бериш эшик жана кичине бөлмө үчүн адатта 4 Мп жетиштүү.'],
      ['8 Мп качан керек', 'Кең аянтта алыстан жүздү же унаанын номерин көрүү керек болсо, 8 Мп же зуму бар камера алыңыз.'],
      ['Дагы эмне маанилүү', 'Түнкү көрүү, көчө үчүн нымдан коргоо жана жакшы объектив мегапикселден кем эмес маанилүү.'] ] },
    en: { lead: 'More megapixels mean more detail, but also more disk space.', body: [
      ['When 4 MP is enough', 'For a yard, front door or small room 4 MP is usually enough.'],
      ['When you need 8 MP', 'To make out faces or number plates from far away over a wide area, choose 8 MP or a zoom camera.'],
      ['What else matters', 'Night vision, weather protection outdoors and a good lens matter as much as megapixels.'] ] },
  },
  {
    id: 'nochnoe-videnie', date: '28.11.2026', tag: 'Статья', img: img('tvt-bullet'), cat: 'Видеонаблюдение',
    title: 'Цветное ночное видение: как оно работает',
    ru: { lead: 'Обычная камера ночью снимает чёрно‑белое изображение, камера с подсветкой — цветное.', body: [
      ['ИК‑подсветка', 'Инфракрасные диоды почти незаметны для глаза, картинка получается чёрно‑белой.'],
      ['Белая подсветка', 'Камера включает белый свет и снимает в цвете: видно цвет одежды и машины. Свет заметен и заодно отпугивает.'],
      ['Совет', 'Проверьте, чтобы перед камерой не было стекла, стены или веток: отражённый свет засвечивает кадр.'] ] },
    ky: { lead: 'Кадимки камера түнкүсүн ак‑кара тартат, жарыгы бар камера түстүү тартат.', body: [
      ['ИК‑жарык', 'Инфракызыл диоддор көзгө дээрлик көрүнбөйт, сүрөт ак‑кара чыгат.'],
      ['Ак жарык', 'Камера ак жарыкты күйгүзүп түстүү тартат: кийимдин жана унаанын түсү көрүнөт. Жарык байкалат жана чоочун адамды да чочутат.'],
      ['Кеңеш', 'Камеранын алдында айнек, дубал же бутак болбосун: чагылган жарык кадрды агартып жиберет.'] ] },
    en: { lead: 'A regular camera records black and white at night; a camera with a light records in colour.', body: [
      ['IR light', 'Infrared LEDs are almost invisible to the eye and give a black‑and‑white picture.'],
      ['White light', 'The camera turns on white light and records in colour, so clothes and car colours are visible. The light also deters intruders.'],
      ['Tip', 'Keep glass, walls and branches out of the area right in front of the camera: reflected light washes out the picture.'] ] },
  },
  {
    id: 'arhiv', date: '20.11.2026', tag: 'Статья', img: img('kit-hik'), cat: 'Видеонаблюдение',
    title: 'Как рассчитать архив видеорегистратора',
    ru: { lead: 'Объём диска зависит от числа камер, битрейта и того, сколько дней нужно хранить запись.', body: [
      ['Формула', 'Гигабайт в сутки на камеру ≈ битрейт в Мбит/с × 10,8.'],
      ['Пример', '4 камеры по 4 Мбит/с дают около 170 ГБ в сутки. Диска на 2 ТБ хватит примерно на 11 дней.'],
      ['Как сэкономить', 'Кодек H.265 и запись по движению заметно уменьшают объём.'] ] },
    ky: { lead: 'Дисктин көлөмү камералардын санына, битрейтке жана жазуу канча күн сакталарына жараша болот.', body: [
      ['Формула', 'Бир камерага суткасына гигабайт ≈ битрейт (Мбит/с) × 10,8.'],
      ['Мисал', '4 Мбит/с менен 4 камера суткасына болжол менен 170 ГБ жазат. 2 ТБ диск болжол менен 11 күнгө жетет.'],
      ['Кантип үнөмдөө керек', 'H.265 кодеги жана кыймыл болгондо гана жазуу көлөмдү кыйла азайтат.'] ] },
    en: { lead: 'Disk size depends on the number of cameras, bitrate and how many days you keep footage.', body: [
      ['Formula', 'Gigabytes per day per camera ≈ bitrate in Mbit/s × 10.8.'],
      ['Example', '4 cameras at 4 Mbit/s record about 170 GB a day. A 2 TB disk lasts about 11 days.'],
      ['Saving space', 'The H.265 codec and motion recording cut the volume considerably.'] ] },
  },
];
