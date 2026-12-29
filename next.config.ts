import type { NextConfig } from "next";
const config: NextConfig = {
  trailingSlash: true,
  async headers() {
    return [{source:"/:path*",missing:[{type:"host",value:"www\\.captureeveryopportunity\\.com"}],headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}];
  },
  async redirects(){
    return [
      {source:"/product-page/",destination:"/services/",permanent:true},
      {source:"/pricing/a-la-carte/",destination:"/pricing/",permanent:true},
      {source:"/preview/poppins/",destination:"/",permanent:true},
      {source:"/geofencing/",destination:"/geofencing-2/",permanent:true},
      {source:"/geocoding/",destination:"/geocoding-2/",permanent:true}
    ];
  }
};
export default config;
