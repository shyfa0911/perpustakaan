"use client";

import { signOut } from "next-auth/react";
import { useCallback } from "react";
import { callbackify } from "util";

export default function LogoutButton() {
  return (
    <>
      <button onClick={() => signOut(useCallback)} className="text-red-500">
        Log out
      </button>
    </>
  );
}
