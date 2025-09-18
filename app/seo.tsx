// pages/index.tsx
import SEO from '../components/SEO';

const HomePage = () => {
  return (
    <>
      <SEO
        title="سعید دو | توسعه‌دهنده فرانت‌اند"
        description="سعید دیو با بیش از 3 سال تجربه در ساخت وب‌سایت‌های واکنش‌گرا و کاربرپسند با استفاده از React و Next.js"
        image="https://saeeddev.com/images/og-image.jpg"
        url="https://saeeddev.pages.dev"
      />
      <h1>به سایت من خوش آمدید!</h1>
      {/* محتوای صفحه */}
    </>
  );
};

export default HomePage;
