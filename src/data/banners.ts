import type { CategoryId } from './categories';

import heroCookwareImg from '../assets/images/hero_kitchen_cookware_1797246897424.jpg';
import heroDiningImg from '../assets/images/hero_dining_serving_1797246896649.jpg';
import cookwareSetImg from '../assets/images/product_cookware_set_1797246898126.jpg';
import knifeUtensilsImg from '../assets/images/product_knife_utensils_1797246897280.jpg';
import teaKettleSetImg from '../assets/images/product_tea_kettle_set_1797246898286.jpg';
import espressoMakerImg from '../assets/images/product_espresso_maker_1797246898851.jpg';
import dinnerwareSvg from '../assets/images/product_dinnerware_set.svg';
import glassStorageSvg from '../assets/images/product_glass_storage.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface KitchenCollectionLine {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-cookware',
    eyebrow: 'فروشگاه لوازم آشپزخانه امیر · اصفهان',
    title: 'ظروف پخت‌وپز و ابزار حرفه‌ای خانه',
    subtitle:
      'تنوع سرویس‌های قابلمه گرانیتی، چاقو و ابزار آشپزی کاربردی — تنوع و زیبایی در قلب آشپزخانه شما',
    ctaLabel: 'مشاهده سرویس قابلمه',
    targetProductId: 'amir-granite-cookware-10',
    image: heroCookwareImg,
    gradientBg: 'from-[#38393c] via-[#4f5054] to-[#8e3330]',
  },
  {
    id: 'slide-dining',
    eyebrow: 'ملزومات جهیزیه و پذیرایی',
    title: 'چیدمان چشم‌نواز میز غذاخوری',
    subtitle:
      'سرویس‌های چینی غذاخوری، ظروف سرو مهمانی و پکیج‌های منتخب برای خانواده‌ها و زوج‌های جوان',
    ctaLabel: 'مشاهده ظروف پذیرایی',
    targetCategory: 'tableware',
    image: heroDiningImg,
    gradientBg: 'from-[#38393c] via-[#4f5054] to-[#876414]',
  },
  {
    id: 'slide-beverage',
    eyebrow: 'گوشه چای و قهوه خانگی',
    title: 'دم‌آوری دل‌چسب در آشپزخانه',
    subtitle:
      'کتری برقی استیل، قوری پیرکس دمنوش و اسپرسوسازهای رومیزی برای لحظه‌های گرم خانواده',
    ctaLabel: 'بررسی تجهیزات برقی',
    targetProductId: 'amir-tea-kettle-combo',
    image: teaKettleSetImg,
    gradientBg: 'from-[#38393c] via-[#454f3b] to-[#4f731c]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cookware',
    tag: 'پخت‌وپز روزمره',
    title: 'قابلمه و تابه گرانیتی',
    subtitle: 'نچسب و مقاوم در برابر حرارت',
    categoryId: 'cookware',
    image: cookwareSetImg,
    surfaceGradient: 'from-[#38393c] via-[#4f5054] to-[#d9433f]',
  },
  {
    id: 'quad-utensils',
    tag: 'آماده‌سازی سریع',
    title: 'چاقو و ابزار آشپزی',
    subtitle: 'دسته چوب گردو و سیلیکون',
    categoryId: 'utensils',
    image: knifeUtensilsImg,
    surfaceGradient: 'from-[#38393c] via-[#544c3c] to-[#b8820b]',
  },
  {
    id: 'quad-appliances',
    tag: 'کافی‌بار و دمنوش',
    title: 'اسپرسوساز و کتری',
    subtitle: 'تجهیزات کاربردی برقی',
    categoryId: 'appliances',
    image: espressoMakerImg,
    surfaceGradient: 'from-[#38393c] via-[#454e3c] to-[#699824]',
  },
  {
    id: 'quad-dowry',
    tag: 'جهیزیه و نظم‌دهی',
    title: 'بانکه شیشه‌ای و چینی',
    subtitle: 'هماهنگی کامل آشپزخانه عروس',
    categoryId: 'dowry',
    image: glassStorageSvg,
    surfaceGradient: 'from-[#38393c] via-[#4f5054] to-[#626262]',
  },
];

export const KITCHEN_COLLECTIONS_ROW_1: KitchenCollectionLine[] = [
  { id: 'c-granite', name: 'Granite Cookware', subtitle: 'سرویس قابلمه و تابه نچسب' },
  { id: 'c-porcelain', name: 'Fine Porcelain', subtitle: 'ظروف غذاخوری و پذیرایی' },
  { id: 'c-steel', name: 'Stainless 18/10', subtitle: 'کتری، ابزار و چاقو استیل' },
  { id: 'c-castiron', name: 'Cast Iron', subtitle: 'تابه‌های چدنی و گریل' },
  { id: 'c-borosilicate', name: 'Borosilicate', subtitle: 'قوری دمنوش و بانکه شیشه‌ای' },
  { id: 'c-bamboo', name: 'Natural Bamboo', subtitle: 'تخته برش و درب‌های هوابند' },
];

export const KITCHEN_COLLECTIONS_ROW_2: KitchenCollectionLine[] = [
  { id: 'c-dowry', name: 'Bridal Dowry', subtitle: 'پکیج‌های منتخب جهیزیه' },
  { id: 'c-barista', name: 'Home Barista', subtitle: 'اسپرسوساز و تجهیزات قهوه' },
  { id: 'c-silicone', name: 'Heat-Safe Silicone', subtitle: 'کفگیر، ملاقه و همزن آشپزی' },
  { id: 'c-pantry', name: 'Pantry Organizers', subtitle: 'نظم‌دهنده کابینت و کشو' },
  { id: 'c-serving', name: 'Table Serving', subtitle: 'ظروف سرو و مهمانی' },
  { id: 'c-everyday', name: 'Everyday Kitchen', subtitle: 'لوازم ضروری پخت روزمره' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-cookware',
    title: 'ظروف پخت‌وپز و تابه‌های چدنی',
    subtitle: 'سرویس قابلمه گرانیتی و تابه‌های سرو گرم',
    categoryId: 'cookware',
    image: cookwareSetImg,
  },
  {
    id: 'spot-tableware',
    title: 'ظروف غذاخوری، پذیرایی و جهیزیه',
    subtitle: 'سرویس چینی ۲۴ پارچه و بانکه‌های نظم‌دهنده',
    categoryId: 'tableware',
    image: dinnerwareSvg,
  },
];
