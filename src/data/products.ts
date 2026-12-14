import type { CategoryId } from './categories';

import cookwareSetImg from '../assets/images/product_cookware_set_1797246898126.jpg';
import knifeUtensilsImg from '../assets/images/product_knife_utensils_1797246897280.jpg';
import teaKettleSetImg from '../assets/images/product_tea_kettle_set_1797246898286.jpg';
import espressoMakerImg from '../assets/images/product_espresso_maker_1797246898851.jpg';
import heroCookwareImg from '../assets/images/hero_kitchen_cookware_1797246897424.jpg';
import heroDiningImg from '../assets/images/hero_dining_serving_1797246896649.jpg';

import dinnerwareSvg from '../assets/images/product_dinnerware_set.svg';
import castIronSvg from '../assets/images/product_cast_iron_pan.svg';
import glassStorageSvg from '../assets/images/product_glass_storage.svg';
import bambooBoardsSvg from '../assets/images/product_bamboo_boards.svg';
import spiceGrinderSvg from '../assets/images/product_spice_grinder.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'amir-granite-cookware-10',
    title: 'سرویس قابلمه و تابه گرانیتی ۱۰ پارچه مدل آوا (نمونه نمایشگاهی)',
    englishModel: 'Granite Cookware Set 10P',
    brandName: 'Amir Selection',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: cookwareSetImg,
    gallery: [cookwareSetImg, heroCookwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس کامل پخت‌وپز با پوشش گرانیتی نچسب، درب شیشه‌ای سوپاپ‌دار و دسته‌های ارگونومیک مناسب جهیزیه و مصرف روزانه.',
    fullDescription:
      'این سرویس نمونه برای معرفی ظروف پخت‌وپز با دوام در فروشگاه لوازم آشپزخانه امیر آماده شده است. پخش یکنواخت حرارت در کف چندلایه و پوشش نچسب داخلی، پخت‌وپز کم‌روغن و شست‌وشوی آسان را برای خانواده‌ها و زوج‌های جوان فراهم می‌کند. مشخصات و قیمت‌های درج‌شده جنبه نمایشی دارند.',
    variants: [
      {
        id: 'cookware-charcoal-10',
        label: 'ذغالی سنگی · ۱۰ پارچه',
        colorName: 'ذغالی سنگی',
        colorHex: '#2f3237',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۰ پارچه (۳ قابلمه + ۲ تابه)',
        price: 8900000,
        originalPrice: 9850000,
        stock: 8,
        image: cookwareSetImg,
      },
      {
        id: 'cookware-sand-10',
        label: 'بژ شنی · ۱۰ پارچه',
        colorName: 'بژ شنی',
        colorHex: '#b8a99a',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۰ پارچه (۳ قابلمه + ۲ تابه)',
        price: 9100000,
        originalPrice: 9850000,
        stock: 5,
        image: cookwareSetImg,
      },
      {
        id: 'cookware-charcoal-12',
        label: 'ذغالی سنگی · ۱۲ پارچه کامل',
        colorName: 'ذغالی سنگی',
        colorHex: '#2f3237',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۲ پارچه با شیرجوش و تابه گریل',
        price: 11200000,
        stock: 0,
        image: cookwareSetImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'آلومینیوم دایکست با پوشش گرانیتی چندلایه' },
      { label: 'سایز قابلمه‌ها', value: '۲۰، ۲۴ و ۲۸ سانتی‌متر به همراه درب پیرکس' },
      { label: 'سایز تابه‌ها', value: 'تابه تک‌دسته ۲۴ و تابه دو دسته ۲۸ سانتی‌متر' },
      { label: 'سازگاری حرارتی', value: 'مناسب اجاق گازی، برقی و سرامیکی' },
      { label: 'شست‌وشو', value: 'شست‌وشوی دستی با اسکاچ نرم توصیه می‌شود' },
    ],
    faqs: [
      {
        question: 'آیا برای هم‌زدن غذا در این سرویس باید از کفگیر چوبی یا سیلیکونی استفاده کرد؟',
        answer:
          'بله، استفاده از ابزار سیلیکونی یا چوبی باعث حفظ سطح نچسب گرانیتی و افزایش عمر مفید ظروف می‌شود.',
      },
      {
        question: 'اقلام سرویس ۱۰ پارچه و ۱۲ پارچه چه تفاوتی دارند؟',
        answer:
          'نسخه ۱۲ پارچه علاوه بر ۳ قابلمه و ۲ تابه، شامل شیرجوش درب‌دار و تابه کوچک‌تر تکمیلی در مدل نمونه است.',
      },
    ],
  },
  {
    id: 'amir-knife-utensil-block',
    title: 'ست چاقو آشپزخانه استیل و ابزار سیلیکونی دسته گردو (نمونه)',
    englishModel: 'Chef Knife & Utensil Set',
    brandName: 'Amir Selection',
    categoryId: 'utensils',
    categoryLabel: 'ابزار آشپزی',
    image: knifeUtensilsImg,
    gallery: [knifeUtensilsImg, bambooBoardsSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پایه چوبی رومیزی شامل ۶ چاقوی استیل ضدزنگ، قیچی آشپزخانه و ۳ ابزار کاربردی کفگیر، ملاقه و همزن.',
    fullDescription:
      'مجموعه کارآمد چاقو و ابزار آشپزی با دسته‌های چوب طبیعی و سری‌های سیلیکونی مقاوم در برابر حرارت که هم برای آماده‌سازی روزمره و هم چیدمان شکیل روی صفحه کابینت عروس‌خانم‌ها طراحی شده است.',
    variants: [
      {
        id: 'knife-walnut-10',
        label: 'چوب گردو تیره · ست ۱۰ تکه',
        colorName: 'چوب گردو تیره',
        colorHex: '#6e4c36',
        optionGroupLabel: 'نوع ست',
        optionValue: 'پایه چاقو + ۳ ابزار سیلیکونی',
        price: 4650000,
        originalPrice: 5200000,
        stock: 11,
        image: knifeUtensilsImg,
      },
      {
        id: 'knife-oak-6',
        label: 'چوب بلوط روشن · ست پایه چاقو',
        colorName: 'چوب بلوط روشن',
        colorHex: '#b98f64',
        optionGroupLabel: 'نوع ست',
        optionValue: 'پایه چوبی و ۶ چاقو (بدون کفگیر)',
        price: 3480000,
        stock: 6,
        image: knifeUtensilsImg,
      },
    ],
    specs: [
      { label: 'جنس تیغه', value: 'استیل ضدزنگ مناسب برش گوشت، نان و سبزیجات' },
      { label: 'جنس پایه و دسته‌ها', value: 'چوب طبیعی فرآوری‌شده مقاوم در برابر رطوبت' },
      { label: 'تحمل حرارتی ابزار سیلیکونی', value: 'مناسب پخت روزمره تا ۲۲۰ درجه سانتی‌گراد (نمونه)' },
      { label: 'نکته نگهداری', value: 'خشک‌کردن تیغه و دسته چوبی بلافاصله پس از شست‌وشو' },
    ],
    faqs: [
      {
        question: 'آیا امکان شست‌وشوی این ست در ماشین ظرفشویی وجود دارد؟',
        answer:
          'به دلیل دسته‌های چوبی طبیعی، شست‌وشوی دستی و خشک‌کردن سریع برای ماندگاری بافت چوب پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'amir-tea-kettle-combo',
    title: 'ست کتری برقی دماسنج‌دار و قوری دمنوش پیرکس با ۲ فنجان دوجداره',
    englishModel: 'Gooseneck Kettle & Tea Set',
    brandName: 'Amir Selection',
    categoryId: 'appliances',
    categoryLabel: 'تجهیزات کاربردی آشپزخانه',
    image: teaKettleSetImg,
    gallery: [teaKettleSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کتری استیل با لوله باریک کنترل‌شده و پایه تنظیم دما به همراه قوری شیشه‌ای صافی‌دار و دو لیوان دمنوش.',
    fullDescription:
      'ترکیبی کاربردی و زیبا برای سرو چای ایرانی، دمنوش‌های گیاهی و قهوه دمی. کتری استیل ضدزنگ در کنار قوری بوروسیلیکات شفاف با فیلتر استیل، میز پذیرایی گرم و صمیمی را کامل می‌کند.',
    variants: [
      {
        id: 'kettle-steel-set',
        label: 'استیل برس‌خورده · ست کامل کتری و قوری',
        colorName: 'استیل برس‌خورده',
        colorHex: '#9499a1',
        optionGroupLabel: 'ظرفیت و پکیج',
        optionValue: 'کتری ۱ لیتر + قوری ۸۰۰ میلی‌لیتر + ۲ فنجان',
        price: 5750000,
        originalPrice: 6400000,
        stock: 9,
        image: teaKettleSetImg,
      },
      {
        id: 'kettle-matte-black',
        label: 'مشکی مات · ست کتری و قوری',
        colorName: 'مشکی مات',
        colorHex: '#232528',
        optionGroupLabel: 'ظرفیت و پکیج',
        optionValue: 'کتری ۱ لیتر + قوری ۸۰۰ میلی‌لیتر',
        price: 5300000,
        stock: 4,
        image: teaKettleSetImg,
      },
    ],
    specs: [
      { label: 'جنس کتری', value: 'بدنه استیل ضدزنگ با پایه نمایشگر دمای نمونه' },
      { label: 'جنس قوری و فنجان', value: 'شیشه بوروسیلیکات مقاوم در برابر شوک حرارتی' },
      { label: 'فیلتر دم‌آوری', value: 'صافی استیل مشبک قابل جدا شدن و شست‌وشو' },
      { label: 'کاربری', value: 'دم‌آوری چای، دمنوش و قهوه پوراور' },
    ],
    faqs: [
      {
        question: 'آیا قوری پیرکس به‌صورت جداگانه روی شعله مستقیم قابل استفاده است؟',
        answer:
          'در این پکیج نمونه، قوری برای دم‌آوری با آب جوش و نگهداری روی وارمر طراحی شده است.',
      },
    ],
  },
  {
    id: 'amir-espresso-barista',
    title: 'دستگاه اسپرسوساز رومیزی استیل و مشکی با پورتافیلتر دسته چوبی (نمونه)',
    englishModel: 'Barista Compact Espresso',
    brandName: 'Amir Selection',
    categoryId: 'appliances',
    categoryLabel: 'تجهیزات کاربردی آشپزخانه',
    image: espressoMakerImg,
    gallery: [espressoMakerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'اسپرسوساز جمع‌وجور خانگی با نازل بخار برای فوم شیر، گیج فشار عقربه‌ای و بدنه ترکیبی استیل و مشکی مات.',
    fullDescription:
      'انتخابی شکیل برای کافی‌بار آشپزخانه خانگی و جهیزیه عروس. طراحی کم‌جا، سینی چکه استیل قابل شست‌وشو و نازل بخار منعطف امکان تهیه اسپرسو، کاپوچینو و لاته را در خانه فراهم می‌کند.',
    variants: [
      {
        id: 'espresso-steel-black',
        label: 'استیل و مشکی مات · پورتافیلتر ۵۸ میلی‌متر',
        colorName: 'استیل و مشکی',
        colorHex: '#25272b',
        optionGroupLabel: 'مشخصات فنی نمونه',
        optionValue: 'فشار ۱۵ بار · مخزن ۱.۴ لیتر',
        price: 14800000,
        originalPrice: 16200000,
        stock: 6,
        image: espressoMakerImg,
      },
      {
        id: 'espresso-silver',
        label: 'نقره‌ای تمام‌استیل · نسخه کلاسیک',
        colorName: 'نقره‌ای استیل',
        colorHex: '#a3a8b0',
        optionGroupLabel: 'مشخصات فنی نمونه',
        optionValue: 'فشار ۱۵ بار · مخزن ۱.۴ لیتر + تمپر',
        price: 15400000,
        stock: 3,
        image: espressoMakerImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'ترکیب استیل برس‌خورده و پنل مشکی مات' },
      { label: 'پورتافیلتر', value: 'استیل با دسته چوبی ارگونومیک' },
      { label: 'سیستم بخار', value: 'نازل بخار چرخشی مناسب فوم‌گیری شیر' },
      { label: 'اقلام همراه نمونه', value: 'تمپر استیل و بسکت تک و دوبل' },
    ],
    faqs: [
      {
        question: 'آیا این دستگاه فضای زیادی روی کابینت اشغال می‌کند؟',
        answer:
          'خیر، طراحی کم‌عرض آن به‌طور ویژه برای آشپزخانه‌های خانگی و میزهای کافی‌بار کوچک در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'amir-porcelain-dinnerware-24',
    title: 'سرویس غذاخوری چینی ۲۴ پارچه ۶ نفره مدل ماهور (نمونه جهیزیه)',
    englishModel: 'Mahoor Porcelain 24P',
    brandName: 'Amir Tableware',
    categoryId: 'tableware',
    categoryLabel: 'ظروف غذاخوری و پذیرایی',
    image: dinnerwareSvg,
    gallery: [dinnerwareSvg, heroDiningImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'سرویس چینی سبک و شفاف با لعاب مقاوم، مناسب سرو روزمره و مهمانی‌های خانوادگی.',
    fullDescription:
      'سرویس غذاخوری ماهور با طراحی ساده و ماندگار، هماهنگی بالایی با چیدمان مدرن و کلاسیک میز غذا دارد. در این صفحه نمونه امکان انتخاب رنگ لعاب و تعداد نفرات سرویس در دسترس است.',
    variants: [
      {
        id: 'dinner-ivory-6',
        label: 'سفید صدفی · ۶ نفره (۲۴ پارچه)',
        colorName: 'سفید صدفی',
        colorHex: '#f3f1ec',
        optionGroupLabel: 'سرویس نفره',
        optionValue: '۶ نفره · ۲۴ پارچه',
        price: 6200000,
        originalPrice: 6900000,
        stock: 10,
        image: dinnerwareSvg,
      },
      {
        id: 'dinner-gold-12',
        label: 'کرم حاشیه‌طلایی · ۱۲ نفره (۴۸ پارچه)',
        colorName: 'کرم حاشیه‌طلایی',
        colorHex: '#e6d8bd',
        optionGroupLabel: 'سرویس نفره',
        optionValue: '۱۲ نفره · ۴۸ پارچه مهمانی',
        price: 11900000,
        stock: 4,
        image: dinnerwareSvg,
      },
    ],
    specs: [
      { label: 'اقلام ۶ نفره (نمونه)', value: '۶ بشقاب غذاخوری، ۶ خورشت‌خوری، ۶ پیش‌دستی، ۶ پیاله' },
      { label: 'جنس', value: 'چینی با لعاب براق و وزن متعادل' },
      { label: 'استفاده در مایکروویو', value: 'نسخه سفید صدفی بدون نوار فلزی مناسب مایکروویو است' },
    ],
    faqs: [
      {
        question: 'آیا سرویس با حاشیه طلایی در ماشین ظرفشویی قرار می‌گیرد؟',
        answer:
          'برای حفظ درخشندگی نوار طلایی، شست‌وشو با برنامه ملایم یا شست‌وشوی دستی پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'amir-cast-iron-skillet',
    title: 'تابه چدنی دو دسته شیاردار مناسب گریل و سرو روی میز (نمونه)',
    englishModel: 'Cast Iron Grill Pan',
    brandName: 'Amir Selection',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: castIronSvg,
    gallery: [castIronSvg, heroCookwareImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'تابه چدنی ضخیم با دو دسته مقاوم و کاور سیلیکونی جداشونده، مناسب پخت استیک، مرغ و سرو مستقیم.',
    fullDescription:
      'ظروف چدنی حرارت را به‌صورت عمیق در خود نگه می‌دارند و طعم غذا را بهتر حفظ می‌کنند. این مدل دارای دو کاور سیلیکونی دستگیره برای جابه‌جایی ایمن است.',
    variants: [
      {
        id: 'cast-black-26',
        label: 'مشکی چدنی · قطر ۲۶ سانتی‌متر',
        colorName: 'مشکی چدنی',
        colorHex: '#25272b',
        optionGroupLabel: 'سایز و قطر',
        optionValue: 'قطر ۲۶ سانتی‌متر · با کاور دستگیره',
        price: 2450000,
        originalPrice: 2800000,
        stock: 14,
        image: castIronSvg,
      },
      {
        id: 'cast-red-28',
        label: 'قرمز اناری · قطر ۲۸ سانتی‌متر',
        colorName: 'قرمز اناری',
        colorHex: '#c0332e',
        optionGroupLabel: 'سایز و قطر',
        optionValue: 'قطر ۲۸ سانتی‌متر · لعاب‌دار',
        price: 2950000,
        stock: 7,
        image: castIronSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'چدن سنگین با شیارهای گریل' },
      { label: 'تجهیزات جانبی', value: 'یک جفت کاور سیلیکونی مقاوم در برابر حرارت' },
      { label: 'استفاده در فر', value: 'قابل قرارگیری داخل فر (پس از برداشتن کاور سیلیکونی)' },
    ],
    faqs: [
      {
        question: 'بعد از شستن تابه چدنی چه نکته‌ای را رعایت کنیم؟',
        answer: 'تابه را با دستمال کاملاً خشک کنید و با چند قطره روغن خوراکی سطح آن را چرب نگه دارید.',
      },
    ],
  },
  {
    id: 'amir-glass-storage-set',
    title: 'ست ۶ عددی بانکه شیشه‌ای درب بامبو واشر‌دار (مناسب نظم‌دهی کابینت)',
    englishModel: 'Borosilicate Bamboo Jars 6P',
    brandName: 'Amir Home',
    categoryId: 'dowry',
    categoryLabel: 'ملزومات جهیزیه و نظم‌دهی',
    image: glassStorageSvg,
    gallery: [glassStorageSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'مجموعه ۶ بانکه شفاف در سه سایز پرکاربرد برای نگهداری حبوبات، ادویه، چای و قهوه با درب هوابند.',
    fullDescription:
      'بدنه شیشه‌ای شفاف به شما کمک می‌کند محتوای داخل بانکه را به‌سرعت ببینید و واشر سیلیکونی زیر درب بامبو مانع نفوذ رطوبت و هوا به مواد خشک می‌شود.',
    variants: [
      {
        id: 'jars-6p-std',
        label: 'پکیج ۶ عددی (۲ بزرگ + ۲ متوسط + ۲ کوچک)',
        colorName: 'شیشه شفاف و بامبو',
        colorHex: '#c9945a',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'ست ۶ عددی سایز ترکیبی',
        price: 1780000,
        originalPrice: 2050000,
        stock: 18,
        image: glassStorageSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'شیشه بوروسیلیکات شفاف و سبک' },
      { label: 'جنس درب', value: 'چوب بامبو همراه با واشر سیلیکونی هوابند' },
      { label: 'حجم تقریبی (نمونه)', value: '۶۰۰، ۱۰۰۰ و ۱۵۰۰ میلی‌لیتر' },
    ],
    faqs: [
      {
        question: 'آیا شیشه بانکه‌ها قابل شست‌وشو در ماشین ظرفشویی است؟',
        answer: 'بله، بدنه شیشه‌ای قابل شست‌وشو است و درب‌های بامبو بهتر است با دستمال مرطوب تمیز شوند.',
      },
    ],
  },
  {
    id: 'amir-bamboo-cutting-set',
    title: 'ست ۳ عددی تخته برش چوب بامبو شیاردار همراه پایه رومیزی',
    englishModel: 'Bamboo Cutting Boards 3P',
    brandName: 'Amir Selection',
    categoryId: 'utensils',
    categoryLabel: 'ابزار آشپزی',
    image: bambooBoardsSvg,
    gallery: [bambooBoardsSvg, knifeUtensilsImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'سه تخته کار در اندازه‌های مجزا برای گوشت، سبزیجات و نان با پایه ایستاده تهویه‌دار.',
    fullDescription:
      'تفکیک تخته برش برای مواد غذایی مختلف به بهداشت آشپزخانه کمک می‌کند. شیار دور تخته مانع سرریز شدن آب میوه یا مواد غذایی روی سطح میز می‌شود.',
    variants: [
      {
        id: 'bamboo-3p-std',
        label: 'بامبو طبیعی + پایه تیره',
        colorName: 'بامبو طبیعی',
        colorHex: '#d5a66e',
        optionGroupLabel: 'تعداد',
        optionValue: '۳ تخته برش + ۱ پایه ایستاده',
        price: 1320000,
        stock: 15,
        image: bambooBoardsSvg,
      },
    ],
    specs: [
      { label: 'متریال', value: 'بامبوی فشرده چندلایه ضدجذب بو' },
      { label: 'طراحی', value: 'دارای شیار جمع‌آوری مایعات و پایه ایستاده' },
      { label: 'کاربری', value: 'مناسب خردکردن و همچنین سرو پنیر و فینگرفود' },
    ],
    faqs: [],
  },
  {
    id: 'amir-spice-oil-set',
    title: 'ست آسیاب ادویه سرامیکی و بطری روغن‌ریز شیشه‌ای بدون چکه',
    englishModel: 'Spice Mill & Oil Dispenser',
    brandName: 'Amir Home',
    categoryId: 'utensils',
    categoryLabel: 'ابزار آشپزی',
    image: spiceGrinderSvg,
    gallery: [spiceGrinderSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'شامل دو آسیاب دستی نمک و فلفل با تیغه سرامیکی و یک بطری روغن‌ریز با نازل استیل.',
    fullDescription:
      'ابزاری جمع‌وجور برای کنار اجاق گاز و میز غذا که به تنظیم میزان روغن و آسیاب تازه فلفل و نمک در لحظه کمک می‌کند.',
    variants: [
      {
        id: 'spice-oil-3p',
        label: 'ست ۳ عددی رومیزی',
        colorName: 'مشکی و سفید مات',
        colorHex: '#2b2d31',
        optionGroupLabel: 'اقلام',
        optionValue: '۲ آسیاب ادویه + ۱ روغن‌ریز شیشه‌ای',
        price: 1190000,
        originalPrice: 1390000,
        stock: 22,
        image: spiceGrinderSvg,
      },
    ],
    specs: [
      { label: 'مکانیزم آسیاب', value: 'تیغه سرامیکی مقاوم در برابر زنگ‌زدگی' },
      { label: 'ظرف روغن‌ریز', value: 'بدنه شیشه‌ای با دهانه ضدچکه استیل' },
    ],
    faqs: [],
  },
  {
    id: 'amir-dowry-starter-pack',
    title: 'پکیج منتخب جهیزیه آشپزخانه امیر (ظروف پخت‌وپز و ابزار ضروری)',
    englishModel: 'Amir Bridal Dowry Pack',
    brandName: 'Amir Curated',
    categoryId: 'dowry',
    categoryLabel: 'ملزومات جهیزیه و نظم‌دهی',
    image: heroCookwareImg,
    gallery: [heroCookwareImg, cookwareSetImg, knifeUtensilsImg],
    hasVariants: true,
    shortDescription:
      'ترکیب کاربردی از سرویس قابلمه گرانیتی، ست ابزار آشپزی چوبی-سیلیکونی و تخته‌کار برای شروع زندگی مشترک.',
    fullDescription:
      'پکیج نمونه جهیزیه فروشگاه لوازم آشپزخانه امیر با در نظر گرفتن نیازهای واقعی روزمره زوج‌های جوان چیده شده است تا بدون خرید اقلام اضافه و بلااستفاده، لوازم اصلی پخت‌وپز را یکجا در اختیار داشته باشید.',
    variants: [
      {
        id: 'dowry-std-18',
        label: 'پکیج پایه ۱۸ پارچه · ذغالی و چوب گردو',
        colorName: 'ذغالی و گردو',
        colorHex: '#3f4247',
        optionGroupLabel: 'نوع پکیج نمونه',
        optionValue: '۱۸ پارچه (پخت‌وپز + ابزار)',
        price: 13600000,
        originalPrice: 15100000,
        stock: 4,
        image: heroCookwareImg,
      },
      {
        id: 'dowry-full-26',
        label: 'پکیج کامل ۲۶ پارچه · همراه ست بانکه',
        colorName: 'طوسی و بژ',
        colorHex: '#8d887f',
        optionGroupLabel: 'نوع پکیج نمونه',
        optionValue: '۲۶ پارچه کامل جهیزیه',
        price: 17900000,
        stock: 2,
        image: cookwareSetImg,
      },
    ],
    specs: [
      { label: 'اقلام پخت‌وپز', value: 'سرویس قابلمه و تابه گرانیتی ۱۰ پارچه' },
      { label: 'ابزار آماده‌سازی', value: 'تخته کار بامبو + کفگیر و ملاقه و همزن' },
      { label: 'اقلام نظم‌دهی (نسخه کامل)', value: 'ست ۶ عددی بانکه شیشه‌ای درب بامبو' },
      { label: 'مناسب برای', value: 'عروس‌خانم‌ها، زوج‌های جوان و نوسازی آشپزخانه' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب رنگ یا تغییر اقلام در خرید حضوری اصفهان وجود دارد؟',
        answer:
          'در فروشگاه حضوری امیر (خیابان عبدالرزاق اصفهان) می‌توانید ترکیب ظروف و رنگ‌بندی را بر اساس سلیقه خود انتخاب کنید.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
