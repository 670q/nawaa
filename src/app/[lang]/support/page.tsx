import Link from "next/link";

export default function Support({ params }: { params: { lang: string } }) {
  const ar = params.lang !== "en";
  return (
    <div className="min-h-screen max-w-4xl mx-auto px-6 py-16">
      <Link href={`/${params.lang}`} className="text-primary font-bold mb-8 inline-block hover:underline transition">
        ← {ar ? "عودة" : "Back"}
      </Link>
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-extrabold mb-4 text-gray-900">{ar ? "الدعم" : "Support"}</h1>
        <div className="space-y-8 text-gray-700 leading-relaxed text-lg">
          <section>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">{ar ? "تواصل معنا" : "Contact us"}</h2>
            <p>{ar ? "لأي استفسار أو مشكلة في تطبيق نواة، راسلنا على البريد التالي وسنرد خلال أيام العمل:" : "For any question or issue with the Nawa app, email us and we will reply on business days:"}</p>
            <p className="mt-4"><a className="text-primary font-bold hover:underline" href="mailto:support@nawa.app">support@nawa.app</a></p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">{ar ? "الاشتراكات" : "Subscriptions"}</h2>
            <p>{ar ? "يمكنك إدارة اشتراكك أو إلغاؤه من إعدادات حسابك في App Store أو Google Play، واستعادة المشتريات من داخل التطبيق." : "You can manage or cancel your subscription in your App Store or Google Play account settings, and restore purchases inside the app."}</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">{ar ? "حذف الحساب" : "Delete your account"}</h2>
            <p>{ar ? "يمكنك حذف حسابك من داخل التطبيق من الإعدادات، أو باتباع صفحة حذف الحساب." : "You can delete your account in the app settings, or by following the delete account page."}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
