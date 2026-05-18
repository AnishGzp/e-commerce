import { Input } from "@base-ui/react";
import { Handbag, Search } from "lucide-react";

export default function Footer() {
  return (
    <footer className="px-6 py-2 bg-brand text-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 my-2">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1">
            <Handbag className="size-4" />
            <h2 className="font-bold text-lg leading-none tracking-tight text-black">
              Shop<span className="text-white">Ease</span>
            </h2>
          </div>
          <p className="text-muted text-sm">
            Your one-stop shop for all your needs. Best quality, best prices,
            best service.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="font-semibold text-sm mb-0.5 uppercase">Quick Links</p>
          <p className="text-muted text-sm">Home</p>
          <p className="text-muted text-sm">Categories</p>
          <p className="text-muted text-sm">Deals</p>
          <p className="text-muted text-sm">New Arrivals</p>
          <p className="text-muted text-sm">Contact Us</p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="font-semibold text-sm mb-0.5 uppercase">
            Customer Service
          </p>
          <p className="text-muted text-sm">FAQs</p>
          <p className="text-muted text-sm">Shipping Policy</p>
          <p className="text-muted text-sm">Privacy Policy</p>
          <p className="text-muted text-sm">Return Policy</p>
          <p className="text-muted text-sm">Terms & Conditions</p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="font-semibold text-sm mb-0.5 uppercase">My Account</p>
          <p className="text-muted text-sm">My Orders</p>
          <p className="text-muted text-sm">Wishlist</p>
          <p className="text-muted text-sm">Account Details</p>
          <p className="text-muted text-sm">Address Book</p>
          <p className="text-muted text-sm">Logout</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-semibold text-sm mb-0.5 uppercase">News Letter</p>
          <p className="text-muted text-sm">
            Subscribe to get updates on new arrivals and offers.
          </p>
          <div className="flex items-center w-full">
            <Input
              placeholder="Enter your email"
              className="flex-1 min-w-0 bg-white text-black text-sm"
            />
            <div className="p-1 shrink-0 bg-neutral-400">
              <Search className="size-3" />
            </div>
          </div>
        </div>
      </div>
      <div className="py-2 mt-4 border-t border-neutral-300 w-full text-center text-sm">
        &copy; ShopEase. All rights reserved
      </div>
    </footer>
  );
}
