import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'cookware'
  | 'utensils'
  | 'tableware'
  | 'kettle'
  | 'coffee'
  | 'storage'
  | 'dowry'
  | 'grill';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cookware',
    title: 'سرویس قابلمه',
    icon: 'cookware',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس گرانیتی ۱۰ پارچه مدل آوا',
        caption: 'پوشش نچسب بادوام و پخش یکنواخت حرارت برای پخت روزمره و جهیزیه.',
        accentLabel: 'ظروف پخت‌وپز',
        targetProductId: 'amir-granite-cookware-10',
        gradientClass: 'from-[#25272b] via-[#3a2524] to-[#25272b]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ ذغالی و بژ سنگی',
        caption: 'امکان مقایسه تعداد پارچه و مشخصات در صفحه محصول فروشگاه امیر.',
        accentLabel: 'تنوع رنگ‌بندی',
        targetProductId: 'amir-granite-cookware-10',
        gradientClass: 'from-[#2b2926] via-[#4a3625] to-[#25272b]',
      },
    ],
  },
  {
    id: 'story-dowry',
    title: 'پکیج جهیزیه',
    icon: 'dowry',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'چیدمان هوشمند آشپزخانه عروس',
        caption: 'پکیج منتخب قابلمه، ابزار آشپزی و ظروف نظم‌دهنده بدون اقلام اضافه.',
        accentLabel: 'ملزومات جهیزیه',
        targetProductId: 'amir-dowry-starter-pack',
        gradientClass: 'from-[#25272b] via-[#512826] to-[#25272b]',
      },
    ],
  },
  {
    id: 'story-tableware',
    title: 'سرویس چینی',
    icon: 'tableware',
    slides: [
      {
        id: 'st-3-1',
        headline: 'سرویس غذاخوری ۲۴ پارچه ماهور',
        caption: 'قابل انتخاب در نسخه ۶ نفره صدفی و ۱۲ نفره حاشیه‌طلایی برای مهمانی.',
        accentLabel: 'ظروف غذاخوری',
        targetProductId: 'amir-porcelain-dinnerware-24',
        gradientClass: 'from-[#2b2926] via-[#453b2c] to-[#25272b]',
      },
    ],
  },
  {
    id: 'story-utensils',
    title: 'چاقو و ابزار',
    icon: 'utensils',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست چاقو و کفگیر دسته چوب گردو',
        caption: 'تیغه‌های استیل ضدزنگ همراه با ابزار سیلیکونی ایمن برای ظروف گرانیتی.',
        accentLabel: 'ابزار آشپزی',
        targetProductId: 'amir-knife-utensil-block',
        gradientClass: 'from-[#25272b] via-[#3c3329] to-[#25272b]',
      },
    ],
  },
  {
    id: 'story-tea',
    title: 'چای و دمنوش',
    icon: 'kettle',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کتری دماسنج‌دار و قوری پیرکس',
        caption: 'دم‌آوری دقیق چای و دمنوش همراه با دو فنجان شیشه‌ای دوجداره.',
        accentLabel: 'تجهیزات آشپزخانه',
        targetProductId: 'amir-tea-kettle-combo',
        gradientClass: 'from-[#232724] via-[#2e3f27] to-[#25272b]',
      },
    ],
  },
  {
    id: 'story-coffee',
    title: 'اسپرسوساز',
    icon: 'coffee',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کافی‌بار خانگی با اسپرسوساز رومیزی',
        caption: 'طراحی جمع‌وجور استیل و مشکی با پورتافیلتر دسته چوبی و نازل بخار.',
        accentLabel: 'تجهیزات برقی',
        targetProductId: 'amir-espresso-barista',
        gradientClass: 'from-[#25272b] via-[#34363c] to-[#1d1e22]',
      },
    ],
  },
  {
    id: 'story-storage',
    title: 'بانکه و نظم',
    icon: 'storage',
    slides: [
      {
        id: 'st-7-1',
        headline: 'بانکه‌های شیشه‌ای درب بامبو',
        caption: 'نگهداری حبوبات، چای و ادویه با واشر هوابند و نمای مرتب در کابینت.',
        accentLabel: 'نظم‌دهی آشپزخانه',
        targetProductId: 'amir-glass-storage-set',
        gradientClass: 'from-[#25272b] via-[#37432a] to-[#25272b]',
      },
    ],
  },
  {
    id: 'story-grill',
    title: 'تابه چدنی',
    icon: 'grill',
    slides: [
      {
        id: 'st-8-1',
        headline: 'تابه چدنی دو دسته مناسب سرو گرم',
        caption: 'انتقال یکنواخت حرارت برای گریل و سرو مستقیم روی میز غذا.',
        accentLabel: 'ظروف پخت‌وپز',
        targetProductId: 'amir-cast-iron-skillet',
        gradientClass: 'from-[#25272b] via-[#4a2624] to-[#1f2124]',
      },
    ],
  },
];
