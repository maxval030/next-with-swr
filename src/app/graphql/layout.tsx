import { SWRConfig } from "swr";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SWRConfig
      value={{
        revalidateOnFocus: false, // ❌ ไม่ดึงข้อมูลใหม่เมื่อกลับมาที่หน้าต่าง
        revalidateOnReconnect: false, // ❌ ไม่ดึงข้อมูลใหม่เมื่ออินเทอร์เน็ตกลับมา
        revalidateIfStale: false, // ❌ ไม่ดึงข้อมูลใหม่แม้ข้อมูลจะเก่าแล้ว
        refreshWhenOffline: true, // ✅ รีเฟรชเมื่อออฟไลน์
        refreshWhenHidden: false, // ❌ ไม่รีเฟรชเมื่อซ่อนแท็บ
        dedupingInterval: 0, // ❌ ปิดการรวมคำขอซ้ำ
        focusThrottleInterval: 0, // ❌ ปิดการควบคุมการโฟกัส
        errorRetryCount: 0, // ❌ ไม่ลองใหม่เมื่อเกิดข้อผิดพลาด
        revalidateOnMount: true, // ✅ ดึงข้อมูลเมื่อ component โหลดครั้งแรก
      }}
    >
      {children}
    </SWRConfig>
  );
}
