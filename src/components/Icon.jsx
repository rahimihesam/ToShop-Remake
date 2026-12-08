import {
  Menu, Quote, Newspaper, Settings, Phone, ShoppingCart, User, Search, Truck, Undo2, Percent,
  Headset, ShoppingBag, ShieldCheck, ChevronLeft, ChevronRight, ChevronDown, Minus, Plus, Trash2,
  LogOut, X, Mail, MapPin, Printer, Check, Eye,
} from 'lucide-react'

const icons = {
  menu: Menu, quote: Quote, newspaper: Newspaper, cogs: Settings, phone: Phone, cart: ShoppingCart,
  user: User, search: Search, truck: Truck, undo: Undo2, percent: Percent, headset: Headset,
  bag: ShoppingBag, shield: ShieldCheck, left: ChevronLeft, right: ChevronRight, down: ChevronDown,
  minus: Minus, plus: Plus, trash: Trash2, logout: LogOut, close: X, mail: Mail, pin: MapPin,
  print: Printer, check: Check, eye: Eye,
}

export default function Icon({ name, className = 'size-5' }) {
  const Cmp = icons[name]
  return Cmp ? <Cmp className={className} aria-hidden="true" /> : null
}
