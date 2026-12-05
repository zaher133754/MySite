const specialistName = "Захарян Жора";

export const site = {
  name: specialistName,
  title: `Создание и продвижение сайтов / ${specialistName}`,
  description:
    "Разрабатываю сайты и более 5 лет помогаю бизнесу получать клиентов из поиска, карт и соцсетей. Выстраиваю продвижение под задачи бизнеса.",
  telegram: {
    handle: "@stic1337",
    url: "https://t.me/stic1337",
  },
  phone: {
    number: "+79869552653",
    label: "+7 (986) 955-26-53",
  },
};

export const publicSiteUrl = process.env.SITE_URL;
export const siteUrl = new URL(publicSiteUrl || "http://localhost:3000");

export const project = {
  name: "Жан Клод Мангал",
  url: "https://zhanklodmangal.ru/",
};
