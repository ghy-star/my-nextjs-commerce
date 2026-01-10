'use client'
import { MenuList, Title } from "@/lib/constants";
import Link from "next/link";
import { Fragment } from "react";
import { Separator } from "./ui/separator";
import { useCartStore } from "@/store";

export default function Header() {
    const {cartList} = useCartStore()
    return (
        <div className="h-16 px-10 border-b bg-white">
            <div className="container1 flex items-center justify-between h-full">
                <h1 className="text-2xl">
                    <Link href="/">{Title}</Link>
                </h1>
                <div className="flex justify-end space-x-4 text-sm h-1/3">
                    {MenuList.map((item, i) => (
                        <Fragment key={item.text}>
                            {i !== 0 && <Separator orientation="vertical" />}
                            <Link href={item.href}>{item.text}</Link>
                        </Fragment>
                    ))}
                    {cartList.length
                        ? "（" + cartList.length + "）"
                        : ""}
                </div>
            </div>
        </div>
    );
}
