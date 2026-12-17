import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [index("routes/home.tsx"),
route("noticias", "routes/noticias.tsx"),
route("oferta", "routes/oferta.tsx"),
route("proyectos", "routes/proyectos.tsx"),
    
] satisfies RouteConfig;

