import Link from "next/link";

export default function DeleteAccount({ params }: { params: { lang: string } }) {
  const ar = params.lang !== "en";
  return (
    <div className="min-h-screen max-w-4xl mx-auto px-6 py-16">
      <Link href={`/${params.lang}`} className="text-primary font-bold mb-8 inline-block hover:underline transition">
        ← {ar ? "عودة" : "Back"}
      </Link>
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-extrabold mb-4 text-gray-900">{ar ? "حذف الحساب" : "Delete your account"}</h1>
        <div className="space-y-8 text-gray-700 leading-relaxed text-lg">
          <section>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">{ar ? "من داخل التطبيق" : "In the app"}</h2>
            <p>{ar ? "افتح تطبيق نواة، ثم الإعدادات، ثم حذف الحساب، وأكّد الحذف. سيُحذف حسابك وبياناتك المرتبطة به." : "Open the Nawa app, go to Settings, then Delete Account, and confirm. Your account and its associated data will be deleted."}</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">{ar ? "عبر البريد" : "By email"}</h2>
            <p>{ar ? "إذا لم تستطع الدخول إلى التطبيق، راسلنا من بريد حسابك واطلب حذف الحساب:" : "If you cannot access the app, email us from your account email and request account deletion:"}</p>
            <p className="mt-4"><a className="text-primary font-bold hover:underline" href="mailto:support@nawa.app">support@nawa.app</a></p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">{ar ? "ملاحظة عن الاشتراك" : "Subscription note"}</h2>
            <p>{ar ? "حذف الحساب لا يلغي اشتراكك في المتجر. ألغِ الاشتراك من إعدادات App Store أو Google Play حتى لا يتجدد." : "Deleting your account does not cancel your store subscription. Cancel it in your App Store or Google Play settings to stop renewal."}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
