import { redirect } from "next/navigation";

export const metadata = {
  title: "BaiheAI Factory",
  robots: { index: false, follow: false },
};

export default function FactoryDataPage() {
  redirect("https://factory-trial.baihediy.com/");
}
