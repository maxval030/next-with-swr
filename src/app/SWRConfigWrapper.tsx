"use client";
import { SWRConfig } from "swr";
import { SWRDevTools } from "swr-devtools";

export default function SWRConfigWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SWRDevTools>
      <SWRConfig
        value={{
          revalidateOnFocus: true, // ✅ ดึงข้อมูลใหม่เมื่อกลับมาที่หน้าต่าง
        }}
      >
        {children}
      </SWRConfig>
    </SWRDevTools>
  );
}
