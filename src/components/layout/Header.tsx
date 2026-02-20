import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { logout } from "@/features/auth/authSlice";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, User } from "lucide-react";

export default function Header() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-between items-center px-6 py-4 border-b bg-white">
      <h1 className="text-xl font-bold">💰 ExpenseTracker</h1>

      <div className="relative">
        <User
          className="cursor-pointer"
          onClick={() => setOpen(!open)}
        />

        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-md">
            <Button
              variant="ghost"
              className="w-full justify-start"
            >
              My Account
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-red-500"
              onClick={() => dispatch(logout())}
            >
              Sign Out
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}