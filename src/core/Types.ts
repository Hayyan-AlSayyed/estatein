import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export interface Inavbar {
  id: number;
  label: string;
  path: string;
}

export interface IBanner {
  id: number;
  label: string;
  path: string;
  link: string;
}

export interface IHero {
  title: string;
  description: string;
}

export interface IAboutHero {
  title: string;
  description: string;
  stats: IStats[];
  children?: ReactNode;
  className: string;
  img: string;
}

export interface IStats {
  id: number;
  value: string;
  desc: string;
}

export interface ICard {
  id?: number;
  title?: string;
  description?: string;
  icon?: string;
  path?: string;
  cardClass?: string;
}

export interface ISectionHeader {
  id?: number;
  title: string;
  description: string;
  badge?: string;
  SectionClassName?: string;
}

export interface IBaseCard {
  id: number;
  rating?: number;
  title?: string;
  description: string;
  customerName?: string;
  customerLocation?: string;
  customerImage?: string;
}

export interface ILinks {
  id: number;
  label: string;
  path: string;
}

export interface IFooter {
  id: number;
  title: string;
  links: ILinks[];
}

export interface IFcard {
  id: number;
  title: string;
  description?: string;
  icon?: string;
  className?: string;
}

export interface ITeamCard extends IFcard {
  role: string;
  image: string;
}

export interface IValuedCard {
  id: number;
  duration: string;
  title: string;
  domain: string;
  category: string;
  opinion: string;
}
