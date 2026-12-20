interface Data{
    id:number,
    title:string,
    path:string,
}

const navData : Data[] = [
  { id: 1, title: "خانه", path: "/" },
  { id: 2, title: "دوره‌ها", path: "/courses" },
  { id: 3, title: "بلاگ‌ها", path: "/blogs" },
  { id: 4, title: "درباره ما", path: "/about" },
];

export default navData