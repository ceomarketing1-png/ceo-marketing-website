import type {MetadataRoute} from "next";
import {pages,origin} from "./seo";
export default function sitemap():MetadataRoute.Sitemap{
 return ["/",...Object.keys(pages).filter(key=>key!=="case-studies").map(key=>"/"+key+"/"),"/pricing/reveal-pixel/","/pricing/reveal-geo/"].map(path=>({url:origin+path}));
}
