export type CategoryId =
  | 'all'
  | 'cookware'
  | 'tableware'
  | 'utensils'
  | 'appliances'
  | 'dowry';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام لوازم آشپزخانه، ظروف پخت‌وپز، پذیرایی و جهیزیه در فروشگاه امیر',
  },
  {
    id: 'cookware',
    title: 'ظروف پخت‌وپز',
    shortTitle: 'پخت‌وپز',
    description: 'سرویس قابلمه گرانیتی، تابه‌های چدنی و ظروف پخت روزمره',
  },
  {
    id: 'tableware',
    title: 'ظروف غذاخوری و پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'سرویس‌های چینی غذاخوری، قوری دمنوش و ظروف سرو مهمانی',
  },
  {
    id: 'utensils',
    title: 'ابزار آشپزی',
    shortTitle: 'ابزار',
    description: 'ست چاقوی آشپزخانه، کفگیر و ملاقه سیلیکونی، تخته برش و آسیاب ادویه',
  },
  {
    id: 'appliances',
    title: 'تجهیزات کاربردی آشپزخانه',
    shortTitle: 'تجهیزات',
    description: 'کتری برقی دماسنج‌دار، اسپرسوساز خانگی و تجهیزات دم‌آوری',
  },
  {
    id: 'dowry',
    title: 'ملزومات جهیزیه و نظم‌دهی',
    shortTitle: 'جهیزیه',
    description: 'پکیج‌های منتخب جهیزیه، بانکه شیشه‌ای درب بامبو و نظم‌دهنده‌ها',
  },
];
