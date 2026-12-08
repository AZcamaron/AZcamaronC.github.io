// Cada elemento es [xRatio, yRatio, char, lum]
const PREBAKED_ASCII = [
  [0.4214,0.35,"}",0.304],[0.4286,0.35,";",0.092],[0.4143,0.375,"v",0.512],[0.4214,0.375,"-",0.247],[0.2571,0.4,":",0.083],[0.2643,0.4,"v",0.514],[0.2714,0.4,"h",0.816],[0.2786,0.4,"W",0.902],[0.2857,0.4,"k",0.8],[0.2929,0.4,")",0.353],[0.4,0.4,"_",0.236],[0.4071,0.4,"p",0.749],[0.4143,0.4,"m",0.71],[0.4214,0.4,"!",0.142],[0.2357,0.425,"~",0.196],[0.2429,0.425,"Z",0.694],[0.25,0.425,"%",0.949],[0.2571,0.425,"@",0.988],[0.2643,0.425,"@",0.996],[0.2714,0.425,"@",1],[0.2786,0.425,"@",0.996],[0.2857,0.425,"M",0.887],[0.2929,0.425,"v",0.51],[0.3,0.425,"l",0.126],[0.3857,0.425,"I",0.117],[0.3929,0.425,"m",0.712],[0.4,0.425,"$",0.981],[0.4071,0.425,"p",0.749],[0.4143,0.425,"+",0.22],[0.8929,0.425,";",0.098],[0.9,0.425,"j",0.433],[0.9071,0.425,"}",0.307],[0.2143,0.45,"/",0.393],[0.2214,0.45,"h",0.808],[0.2286,0.45,"B",0.958],[0.2357,0.45,"@",0.989],[0.2429,0.45,"@",0.992],[0.25,0.45,"8",0.926],[0.2571,0.45,"/",0.401],[0.3786,0.45,"?",0.268],[0.3857,0.45,"%",0.941],[0.3929,0.45,"$",0.98],[0.4,0.45,"C",0.624],[0.4071,0.45,";",0.091],[0.7214,0.45,"!",0.143],[0.8714,0.45,"<",0.192],[0.8786,0.45,"Z",0.698],[0.8857,0.45,"8",0.929],[0.8929,0.45,"Z",0.697],[0.9,0.45,"l",0.129],[0.1857,0.475,">",0.177],[0.1929,0.475,"0",0.66],[0.2,0.475,"8",0.933],[0.2071,0.475,"$",0.976],[0.2143,0.475,"@",0.992],[0.2214,0.475,"@",0.988],[0.2286,0.475,"a",0.824],[0.2357,0.475,"1",0.343],[0.3,0.475,"l",0.125],[0.3714,0.475,"L",0.635],[0.3786,0.475,"@",0.988],[0.3857,0.475,"8",0.933],[0.3929,0.475,"x",0.475],[0.4929,0.475,"!",0.139],[0.5,0.475,"(",0.372],[0.5071,0.475,"]",0.274],[0.5143,0.475,"<",0.188],[0.5214,0.475,"I",0.106],[0.6286,0.475,";",0.103],[0.6357,0.475,"i",0.161],[0.6429,0.475,"+",0.22],[0.65,0.475,"]",0.282],[0.6571,0.475,"1",0.341],[0.6643,0.475,"/",0.396],[0.6714,0.475,"r",0.451],[0.6786,0.475,"u",0.502],[0.6857,0.475,"*",0.855],[0.6929,0.475,"a",0.827],[0.7,0.475,"I",0.115],[0.7071,0.475,";",0.099],[0.7143,0.475,"j",0.447],[0.7214,0.475,"]",0.271],[0.7929,0.475,";",0.099],[0.8,0.475,"z",0.549],[0.8071,0.475,"Y",0.581],[0.8143,0.475,"c",0.526],[0.85,0.475,"t",0.408],[0.8571,0.475,"a",0.831],[0.8643,0.475,"B",0.96],[0.8714,0.475,"d",0.772],[0.8786,0.475,"-",0.252],[0.1571,0.5,";",0.1],[0.1643,0.5,"x",0.471],[0.1714,0.5,"M",0.894],[0.1786,0.5,"@",0.992],[0.1857,0.5,"@",1],[0.1929,0.5,"@",0.996],[0.2,0.5,"$",0.973],[0.2071,0.5,"d",0.769],[0.2143,0.5,"?",0.266],[0.2786,0.5,"I",0.11],[0.2857,0.5,"Z",0.698],[0.2929,0.5,"@",0.992],[0.3,0.5,"m",0.706],[0.3214,0.5,"|",0.376],[0.3286,0.5,"8",0.933],[0.3357,0.5,"@",0.996],[0.3429,0.5,"@",0.988],[0.35,0.5,"X",0.554],[0.3571,0.5,"]",0.283],[0.3643,0.5,"M",0.887],[0.3714,0.5,"@",0.996],[0.3786,0.5,"@",0.996],[0.3857,0.5,"@",0.992],[0.3929,0.5,"@",0.992],[0.4,0.5,"@",0.996],[0.4071,0.5,"@",0.996],[0.4143,0.5,"Z",0.695],[0.4214,0.5,">",0.177],[0.4286,0.5,"p",0.749],[0.4357,0.5,"@",0.996],[0.4429,0.5,"@",0.992],[0.45,0.5,"@",0.988],[0.4571,0.5,"$",0.976],[0.4643,0.5,"8",0.933],[0.4714,0.5,"W",0.91],[0.4786,0.5,"W",0.91],[0.4857,0.5,"X",0.553],[0.4929,0.5,"&",0.918],[0.5,0.5,"@",0.992],[0.5071,0.5,"*",0.859],[0.5143,0.5,"b",0.78],[0.5214,0.5,"d",0.773],[0.5286,0.5,"b",0.78],[0.5357,0.5,"h",0.82],[0.5429,0.5,"8",0.933],[0.55,0.5,"@",0.992],[0.5571,0.5,"@",0.996],[0.5643,0.5,"@",0.996],[0.5714,0.5,"%",0.953],[0.5786,0.5,"z",0.542],[0.5929,0.5,"?",0.259],[0.6,0.5,"h",0.812],[0.6071,0.5,"@",0.992],[0.6143,0.5,"@",0.992],[0.6214,0.5,"@",0.988],[0.6286,0.5,"$",0.98],[0.6357,0.5,"%",0.946],[0.6429,0.5,"M",0.883],[0.65,0.5,"k",0.804],[0.6571,0.5,"k",0.793],[0.6643,0.5,"8",0.929],[0.6714,0.5,"@",0.996],[0.6786,0.5,"@",1],[0.6857,0.5,"@",0.996],[0.6929,0.5,"p",0.757],[0.7,0.5,"l",0.129],[0.7071,0.5,"0",0.659],[0.7143,0.5,"#",0.871],[0.7214,0.5,"{",0.318],[0.7286,0.5,"n",0.49],[0.7357,0.5,"x",0.466],[0.7643,0.5,"~",0.209],[0.7714,0.5,"Z",0.687],[0.7786,0.5,"c",0.534],[0.7857,0.5,"}",0.307],[0.7929,0.5,"d",0.765],[0.8,0.5,"@",0.992],[0.8071,0.5,"$",0.984],[0.8143,0.5,"~",0.204],[0.8214,0.5,"i",0.157],[0.8286,0.5,"L",0.639],[0.8357,0.5,"B",0.957],[0.8429,0.5,"$",0.984],[0.85,0.5,"h",0.808],[0.8571,0.5,"[",0.295],[0.1357,0.525,"-",0.243],[0.1429,0.525,"w",0.729],[0.15,0.525,"$",0.98],[0.1571,0.525,"@",0.996],[0.1643,0.525,"@",0.996],[0.1714,0.525,"@",1],[0.1786,0.525,"@",0.988],[0.1857,0.525,"q",0.733],[0.1929,0.525,">",0.165],[0.2786,0.525,"i",0.161],[0.2857,0.525,"q",0.745],[0.2929,0.525,"@",1],[0.3,0.525,"L",0.639],[0.3071,0.525,"|",0.38],[0.3143,0.525,"$",0.98],[0.3214,0.525,"@",0.996],[0.3286,0.525,"@",0.996],[0.3357,0.525,"W",0.902],[0.3429,0.525,"t",0.404],[0.35,0.525,"n",0.486],[0.3571,0.525,"8",0.925],[0.3643,0.525,"B",0.957],[0.3714,0.525,"C",0.62],[0.3857,0.525,"1",0.337],[0.3929,0.525,"%",0.953],[0.4,0.525,"@",0.996],[0.4071,0.525,"M",0.89],[0.4143,0.525,"c",0.525],[0.4214,0.525,"h",0.812],[0.4286,0.525,"W",0.91],[0.4357,0.525,"&",0.922],[0.4429,0.525,"Z",0.687],[0.45,0.525,"Z",0.698],[0.4571,0.525,"m",0.702],[0.4643,0.525,"O",0.682],[0.4714,0.525,"1",0.333],[0.4857,0.525,"Z",0.69],[0.4929,0.525,"@",0.988],[0.5,0.525,"M",0.886],[0.5071,0.525,")",0.357],[0.5143,0.525,"X",0.565],[0.5214,0.525,"o",0.847],[0.5286,0.525,"$",0.98],[0.5357,0.525,"@",0.992],[0.5429,0.525,"@",0.992],[0.55,0.525,"8",0.937],[0.5571,0.525,"0",0.667],[0.5643,0.525,"?",0.255],[0.5857,0.525,">",0.176],[0.5929,0.525,"w",0.729],[0.6,0.525,"@",0.996],[0.6071,0.525,"k",0.804],[0.6143,0.525,";",0.094],[0.6286,0.525,")",0.358],[0.6357,0.525,"w",0.725],[0.6429,0.525,"B",0.961],[0.65,0.525,"@",0.988],[0.6571,0.525,"%",0.949],[0.6643,0.525,"q",0.741],[0.6714,0.525,")",0.357],[0.6929,0.525,":",0.086],[0.7,0.525,"p",0.749],[0.7071,0.525,"B",0.957],[0.7143,0.525,"v",0.514],[0.7214,0.525,"r",0.455],[0.7286,0.525,"8",0.925],[0.7357,0.525,"@",0.996],[0.7429,0.525,"]",0.278],[0.7571,0.525,"<",0.184],[0.7643,0.525,"8",0.937],[0.7714,0.525,"*",0.859],[0.7786,0.525,"x",0.471],[0.7857,0.525,"q",0.734],[0.7929,0.525,"@",0.996],[0.8,0.525,"@",1],[0.8071,0.525,"@",0.996],[0.8143,0.525,"@",0.996],[0.8214,0.525,"$",0.976],[0.8286,0.525,"p",0.753],[0.8357,0.525,"]",0.278],[0.1143,0.55,"n",0.489],[0.1214,0.55,"%",0.945],[0.1286,0.55,"@",0.996],[0.1357,0.55,"@",1],[0.1429,0.55,"@",1],[0.15,0.55,"@",0.999],[0.1571,0.55,"@",1],[0.1643,0.55,"M",0.886],[0.1714,0.55,"x",0.475],[0.1786,0.55,"1",0.333],[0.1857,0.55,"{",0.318],[0.1929,0.55,"1",0.333],[0.2,0.55,")",0.349],[0.2071,0.55,"(",0.369],[0.2143,0.55,"/",0.401],[0.2214,0.55,"r",0.448],[0.2286,0.55,"u",0.498],[0.2357,0.55,"X",0.557],[0.2429,0.55,"C",0.616],[0.25,0.55,"m",0.702],[0.2571,0.55,"h",0.812],[0.2643,0.55,"&",0.918],[0.2714,0.55,"O",0.682],[0.2786,0.55,">",0.176],[0.2857,0.55,")",0.345],[0.2929,0.55,"h",0.82],[0.3,0.55,"%",0.945],[0.3071,0.55,"$",0.973],[0.3143,0.55,"@",0.996],[0.3214,0.55,"@",0.988],[0.3286,0.55,"w",0.729],[0.3357,0.55,"[",0.294],[0.3429,0.55,"0",0.659],[0.35,0.55,"$",0.976],[0.3571,0.55,"h",0.812],[0.3643,0.55,"i",0.158],[0.3714,0.55,"n",0.479],[0.3786,0.55,"B",0.969],[0.3857,0.55,"$",0.973],[0.3929,0.55,"d",0.769],[0.4,0.55,"?",0.255],[0.4071,0.55,"{",0.325],[0.4143,0.55,"a",0.827],[0.4214,0.55,"@",0.988],[0.4286,0.55,"a",0.828],[0.4357,0.55,"n",0.491],[0.4429,0.55,"}",0.307],[0.45,0.55,"i",0.154],[0.4786,0.55,"v",0.514],[0.4857,0.55,"%",0.945],[0.4929,0.55,"$",0.98],[0.5,0.55,"$",0.976],[0.5071,0.55,"@",0.992],[0.5143,0.55,"@",0.996],[0.5214,0.55,"@",0.996],[0.5286,0.55,"a",0.835],[0.5357,0.55,"(",0.373],[0.5429,0.55,";",0.091],[0.5786,0.55,"i",0.153],[0.5857,0.55,"L",0.627],[0.5929,0.55,"B",0.969],[0.6,0.55,"M",0.882],[0.6071,0.55,"%",0.945],[0.6143,0.55,"B",0.965],[0.6214,0.55,"&",0.918],[0.6286,0.55,"m",0.702],[0.6357,0.55,")",0.345],[0.65,0.55,"?",0.255],[0.6571,0.55,"k",0.8],[0.6643,0.55,"m",0.706],[0.6714,0.55,"l",0.133],[0.6857,0.55,"I",0.114],[0.6929,0.55,"o",0.839],[0.7,0.55,"%",0.953],[0.7071,0.55,"U",0.596],[0.7143,0.55,"/",0.388],[0.7214,0.55,"W",0.91],[0.7286,0.55,"@",0.988],[0.7357,0.55,"@",0.988],[0.7429,0.55,"d",0.769],[0.75,0.55,"l",0.122],[0.7571,0.55,"%",0.949],[0.7643,0.55,"M",0.89],[0.7714,0.55,"u",0.494],[0.7786,0.55,"0",0.667],[0.7857,0.55,"@",0.992],[0.7929,0.55,"a",0.824],[0.8,0.55,"m",0.714],[0.8071,0.55,"W",0.91],[0.8143,0.55,"%",0.949],[0.8214,0.55,"@",0.992],[0.8286,0.55,"W",0.898],[0.8357,0.55,"u",0.494],[0.8429,0.55,";",0.094],[0.0714,0.575,"]",0.277],[0.0786,0.575,"?",0.268],[0.0857,0.575,"(",0.365],[0.0929,0.575,"w",0.729],[0.1,0.575,"B",0.965],[0.1071,0.575,"@",0.992],[0.1143,0.575,"8",0.937],[0.1214,0.575,"k",0.792],[0.1286,0.575,"@",0.996],[0.1357,0.575,"@",0.999],[0.1429,0.575,"@",0.999],[0.15,0.575,"@",0.999],[0.1571,0.575,"@",0.999],[0.1643,0.575,"@",0.999],[0.1714,0.575,"@",0.999],[0.1786,0.575,"@",0.999],[0.1857,0.575,"@",1],[0.1929,0.575,"@",1],[0.2,0.575,"@",1],[0.2071,0.575,"@",1],[0.2143,0.575,"@",1],[0.2214,0.575,"@",0.996],[0.2286,0.575,"@",0.996],[0.2357,0.575,"@",0.996],[0.2429,0.575,"@",0.995],[0.25,0.575,"@",0.995],[0.2571,0.575,"@",0.996],[0.2643,0.575,"@",0.996],[0.2714,0.575,"@",0.996],[0.2786,0.575,"$",0.976],[0.2857,0.575,"u",0.494],[0.2929,0.575,">",0.173],[0.3,0.575,"b",0.776],[0.3071,0.575,"@",0.992],[0.3143,0.575,"B",0.965],[0.3214,0.575,"X",0.553],[0.3286,0.575,"]",0.282],[0.3357,0.575,"o",0.843],[0.3429,0.575,"@",0.996],[0.35,0.575,"o",0.843],[0.3571,0.575,"#",0.875],[0.3643,0.575,"$",0.984],[0.3714,0.575,"$",0.973],[0.3786,0.575,"m",0.702],[0.3857,0.575,":",0.086],[0.4,0.575,"|",0.376],[0.4071,0.575,"#",0.871],[0.4143,0.575,"d",0.765],[0.4214,0.575,"m",0.71],[0.4286,0.575,"b",0.78],[0.4357,0.575,"o",0.842],[0.4429,0.575,"$",0.973],[0.45,0.575,"B",0.969],[0.4571,0.575,"%",0.949],[0.4643,0.575,"Q",0.655],[0.4714,0.575,"n",0.478],[0.4786,0.575,"#",0.875],[0.4857,0.575,"B",0.969],[0.4929,0.575,"-",0.239],[0.5071,0.575,")",0.353],[0.5143,0.575,"k",0.792],[0.5214,0.575,"%",0.949],[0.5286,0.575,"$",0.98],[0.5357,0.575,"B",0.961],[0.5429,0.575,"B",0.969],[0.55,0.575,"@",0.988],[0.5571,0.575,"*",0.851],[0.5643,0.575,"/",0.388],[0.5714,0.575,"x",0.467],[0.5786,0.575,"%",0.953],[0.5857,0.575,"$",0.984],[0.5929,0.575,"a",0.824],[0.6,0.575,"|",0.384],[0.6429,0.575,"<",0.184],[0.65,0.575,"d",0.765],[0.6571,0.575,"8",0.933],[0.6643,0.575,"j",0.435],[0.6714,0.575,"u",0.506],[0.6786,0.575,"%",0.941],[0.6857,0.575,"@",0.996],[0.6929,0.575,"$",0.973],[0.7,0.575,"C",0.624],[0.7071,0.575,"]",0.271],[0.7143,0.575,"h",0.808],[0.7214,0.575,"*",0.851],[0.7286,0.575,"t",0.412],[0.7357,0.575,"w",0.729],[0.7429,0.575,"#",0.878],[0.75,0.575,"$",0.976],[0.7571,0.575,"8",0.937],[0.7643,0.575,"f",0.42],[0.7714,0.575,"1",0.333],[0.7786,0.575,"8",0.929],[0.7857,0.575,"B",0.961],[0.7929,0.575,"t",0.404],[0.8143,0.575,"j",0.443],[0.8214,0.575,"#",0.875],[0.8286,0.575,"$",0.976],[0.8357,0.575,"@",0.992],[0.8429,0.575,"Z",0.698],[0.85,0.575,">",0.169],[0.0786,0.6,"<",0.181],[0.0857,0.6,"Y",0.576],[0.0929,0.6,"#",0.871],[0.1,0.6,"B",0.969],[0.1071,0.6,"$",0.976],[0.1143,0.6,"%",0.953],[0.1214,0.6,"&",0.922],[0.1286,0.6,"&",0.922],[0.1357,0.6,"%",0.941],[0.1429,0.6,"%",0.945],[0.15,0.6,"8",0.933],[0.1571,0.6,"&",0.918],[0.1643,0.6,"W",0.902],[0.1714,0.6,"#",0.875],[0.1786,0.6,"o",0.843],[0.1857,0.6,"h",0.816],[0.1929,0.6,"b",0.788],[0.2,0.6,"d",0.765],[0.2071,0.6,"w",0.729],[0.2143,0.6,"Z",0.694],[0.2214,0.6,"Q",0.651],[0.2286,0.6,"U",0.596],[0.2357,0.6,"z",0.541],[0.2429,0.6,"n",0.486],[0.25,0.6,"j",0.435],[0.2571,0.6,"/",0.392],[0.2643,0.6,")",0.353],[0.2714,0.6,"{",0.325],[0.2786,0.6,">",0.169],[0.2857,0.6,"(",0.369],[0.2929,0.6,"*",0.863],[0.3,0.6,"@",0.992],[0.3071,0.6,"8",0.929],[0.3143,0.6,"~",0.204],[0.3214,0.6,"{",0.322],[0.3286,0.6,"B",0.969],[0.3357,0.6,"@",0.996],[0.3429,0.6,"@",0.996],[0.35,0.6,"@",0.992],[0.3571,0.6,"8",0.925],[0.3643,0.6,"r",0.455],[0.4,0.6,"?",0.263],[0.4071,0.6,"p",0.757],[0.4143,0.6,"a",0.824],[0.4214,0.6,"Q",0.651],[0.4286,0.6,"(",0.365],[0.4643,0.6,"<",0.189],[0.4714,0.6,"p",0.749],[0.4786,0.6,"$",0.976],[0.4857,0.6,")",0.349],[0.5357,0.6,"I",0.118],[0.5429,0.6,"v",0.51],[0.55,0.6,"o",0.843],[0.5571,0.6,"&",0.918],[0.5643,0.6,"}",0.31],[0.5714,0.6,")",0.357],[0.5786,0.6,"@",0.988],[0.5857,0.6,"h",0.816],[0.5929,0.6,"?",0.259],[0.6429,0.6,"z",0.541],[0.65,0.6,"@",0.992],[0.6571,0.6,"@",0.992],[0.6643,0.6,"8",0.929],[0.6714,0.6,"Y",0.576],[0.6786,0.6,"W",0.91],[0.6857,0.6,"@",0.996],[0.6929,0.6,"Z",0.698],[0.7,0.6,"?",0.267],[0.7071,0.6,"&",0.914],[0.7143,0.6,"%",0.941],[0.7214,0.6,"j",0.435],[0.7357,0.6,"0",0.663],[0.7429,0.6,"$",0.984],[0.75,0.6,"@",0.988],[0.7571,0.6,"j",0.447],[0.7714,0.6,"/",0.397],[0.7786,0.6,"&",0.922],[0.7857,0.6,"|",0.385],[0.8357,0.6,"1",0.332],[0.8429,0.6,"h",0.808],[0.85,0.6,"C",0.62],[0.8571,0.6,"l",0.122],[0.2786,0.625,"Y",0.576],[0.2857,0.625,"$",0.976],[0.2929,0.625,"$",0.98],[0.3,0.625,"C",0.624],[0.3286,0.625,"I",0.11],[0.3357,0.625,"v",0.51],[0.3429,0.625,"w",0.729],[0.35,0.625,"[",0.286],[0.4643,0.625,":",0.087],[0.4714,0.625,"Y",0.573],[0.4786,0.625,"f",0.42],[0.5643,0.625,"<",0.185],[0.5714,0.625,"B",0.969],[0.5786,0.625,"W",0.91],[0.5857,0.625,"j",0.447],[0.6429,0.625,";",0.094],[0.65,0.625,"f",0.427],[0.6571,0.625,"]",0.271],[0.6786,0.625,"~",0.208],[0.6857,0.625,"J",0.6],[0.8571,0.625,"]",0.272],[0.8643,0.625,"C",0.616],[0.8714,0.625,"[",0.294],[0.8786,0.625,";",0.094],[0.2643,0.65,"~",0.196],[0.2714,0.65,"d",0.769],[0.2786,0.65,"@",0.992],[0.2857,0.65,"W",0.902],[0.2929,0.65,"1",0.337],[0.5643,0.65,"W",0.91],[0.5714,0.65,"B",0.965],[0.5786,0.65,"Y",0.582],[0.8786,0.65,"l",0.125],[0.8857,0.65,"J",0.612],[0.8929,0.65,"f",0.424],[0.9,0.65,"l",0.125],[0.2571,0.675,"|",0.376],[0.2643,0.675,"$",0.976],[0.2714,0.675,"$",0.976],[0.2786,0.675,"0",0.667],[0.2857,0.675,"!",0.149],[0.5571,0.675,"b",0.776],[0.5643,0.675,"W",0.898],[0.5714,0.675,"U",0.591],[0.9,0.675,"l",0.13],[0.9071,0.675,"c",0.526],[0.9143,0.675,"c",0.534],[0.9214,0.675,"]",0.275],[0.9286,0.675,"<",0.181],[0.25,0.7,"m",0.714],[0.2571,0.7,"$",0.98],[0.2643,0.7,"M",0.882],[0.2714,0.7,"x",0.463],[0.55,0.7,"r",0.456],[0.5571,0.7,"!",0.142],[0.9286,0.7,"u",0.506],[0.9357,0.7,"d",0.773],[0.2357,0.725,"]",0.277],[0.2429,0.725,"a",0.832],[0.25,0.725,"L",0.632],[0.5429,0.725,")",0.349],[0.55,0.725,"i",0.163],[0.6429,0.725,";",0.096],[0.65,0.725,";",0.1],[0.6929,0.725,"I",0.115],[0.7,0.725,";",0.096],[0.7429,0.725,"I",0.105],[0.75,0.725,";",0.093],[0.8,0.725,"I",0.106],[0.2286,0.75,"n",0.486],[0.2357,0.75,"1",0.335],[0.6429,0.75,"<",0.181],[0.65,0.75,"[",0.297],[0.6571,0.75,"i",0.159],[0.6929,0.75,"(",0.359],[0.7,0.75,"I",0.117],[0.7071,0.75,"[",0.296],[0.7429,0.75,">",0.164],[0.75,0.75,"[",0.285],[0.7571,0.75,"<",0.188],[0.8,0.75,")",0.347],[0.2143,0.775,":",0.083],[0.2214,0.775,"(",0.367],[0.2286,0.775,">",0.166],[0.6429,0.775,"l",0.122],[0.65,0.775,"!",0.14],[0.6929,0.775,"I",0.106],[0.7,0.775,"i",0.154],[0.7429,0.775,"<",0.192],[0.75,0.775,"~",0.205],[0.7571,0.775,";",0.097],[0.7929,0.775,"I",0.116]
];

const CONFIG = {
  fontFamily: '"Courier New", Courier, monospace',
  fontColor: "#ffcae4",
  accentColor: "#ff1e5e",
  repelRadius: 40,
  repelForce: 6.5,
  returnSpeed: 0.0007,        // Regreso lento una vez que empieza a volver
  damping: 0.94,             // Mayor deslizamiento en el aire
  explosionForce: 28,
  explosionSpread: 0.55,
  clickExplosionForce: 30,   // Impulso suficiente para abrir un hueco visible
  clickExplosionRadius: 140, // Radio alrededor del cursor
  clickHoldFrames: 95        // Fotogramas (~0.65s) flotando antes de empezar a volver
};

const stage = document.getElementById("ascii-stage");
const ctx = stage.getContext("2d");
const welcomeScreen = document.getElementById("welcome-screen");
const enterBtn = document.getElementById("enter-btn");
const mainContent = document.getElementById("main-content");

const pointer = { x: -9999, y: -9999, active: false };
let particles = [];
let fontSize = 14;
let isEntering = false;

class AsciiParticle {
  constructor(char, homeX, homeY, brightness) {
    this.char = char;
    this.homeX = homeX;
    this.homeY = homeY;
    this.x = homeX;
    this.y = homeY;
    this.vx = 0;
    this.vy = 0;
    this.brightness = brightness;
    this.holdFrames = 0;
  }

  update() {
    if (pointer.active) {
      const dx = this.x - pointer.x;
      const dy = this.y - pointer.y;
      const distSq = dx * dx + dy * dy;
      const radiusSq = CONFIG.repelRadius * CONFIG.repelRadius;

      if (distSq < radiusSq && distSq > 0.0001) {
        const dist = Math.sqrt(distSq);
        const force = (1 - dist / CONFIG.repelRadius) * CONFIG.repelForce;
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.35;
        this.vx += Math.cos(angle) * force;
        this.vy += Math.sin(angle) * force;
      }
    }

    // Mientras holdFrames > 0, no jalas el símbolo de vuelta: flota y se dispersa
    let activeReturn = CONFIG.returnSpeed;
    if (this.holdFrames > 0) {
      this.holdFrames--;
      activeReturn = 0;
    }

    const pullX = (this.homeX - this.x) * activeReturn;
    const pullY = (this.homeY - this.y) * activeReturn;

    this.vx = (this.vx + pullX) * CONFIG.damping;
    this.vy = (this.vy + pullY) * CONFIG.damping;

    this.x += this.vx;
    this.y += this.vy;
  }

  explodeFrom(originX, originY, power = CONFIG.explosionForce) {
    const dx = this.x - originX;
    const dy = this.y - originY;
    const dist = Math.hypot(dx, dy) || 1;
    const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.45;

    const proximityBoost = 1 + Math.max(0, 1 - dist / 600) * 0.65;
    const randomFactor = (1 - CONFIG.explosionSpread * 0.5) + Math.random() * CONFIG.explosionSpread;
    const impulse = power * proximityBoost * randomFactor;

    this.vx += Math.cos(angle) * impulse;
    this.vy += Math.sin(angle) * impulse;
  }

  explodeFromC(
    originX,
    originY,
    power = CONFIG.clickExplosionForce,
    maxRadius = CONFIG.clickExplosionRadius
  ) {
    const dx = this.x - originX;
    const dy = this.y - originY;
    const dist = Math.hypot(dx, dy);

    if (maxRadius !== null && dist > maxRadius) {
      return;
    }

    const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.55;
    // Caída lineal suave en lugar de cuadrática para que todo el radio reaccione bien
    const falloff = maxRadius !== null ? (1 - (dist / maxRadius) * 0.65) : 1;
    const randomFactor = 0.8 + Math.random() * 0.4;
    const impulse = power * falloff * randomFactor;

    this.vx += Math.cos(angle) * impulse;
    this.vy += Math.sin(angle) * impulse;

    // Pausa el retorno durante ~40 fotogramas con ligera variación por partícula
    this.holdFrames = CONFIG.clickHoldFrames + Math.floor(Math.random() * 20);
  }

  draw(context) {
    const speed = Math.hypot(this.vx, this.vy);
    context.font = `${fontSize}px ${CONFIG.fontFamily}`;
    context.fillStyle = speed > 0.9 ? CONFIG.accentColor : CONFIG.fontColor;
    context.globalAlpha = Math.max(0.25, Math.min(1, 0.35 + this.brightness * 0.75));
    context.fillText(this.char, this.x, this.y);
  }
}

function buildFromPrebaked() {
  const w = stage.width;
  const h = stage.height;

  // Relación de aspecto base del arreglo PREBAKED_ASCII (ancho vs alto)
  const baseAspect = 16 / 9;
  const maxWidth = w * 0.85;
  const maxHeight = h * 0.72;

  let boxWidth = maxWidth;
  let boxHeight = boxWidth / baseAspect;

  if (boxHeight > maxHeight) {
    boxHeight = maxHeight;
    boxWidth = boxHeight * baseAspect;
  }

  const offsetX = (w - boxWidth) / 2;
  const offsetY = (h - boxHeight) / 2;

  // Escala tipográfica adaptable a móvil y escritorio
  fontSize = Math.max(8, Math.min(26, Math.round(boxWidth / 82)));
  ctx.textBaseline = "top";

  particles = PREBAKED_ASCII.map(([xRatio, yRatio, ch, lum]) => {
    const homeX = offsetX + xRatio * boxWidth;
    const homeY = offsetY + yRatio * boxHeight;
    return new AsciiParticle(ch, homeX, homeY, lum);
  });
}

function resizeStage() {
  stage.width = welcomeScreen.clientWidth;
  stage.height = welcomeScreen.clientHeight;
  buildFromPrebaked();
}

function animate() {
  ctx.clearRect(0, 0, stage.width, stage.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw(ctx);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}

stage.addEventListener("click", (e) => {
  if (isEntering) return;

  const rect = stage.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;

  for (let i = 0; i < particles.length; i++) {
    particles[i].explodeFromC(
      clickX,
      clickY,
      CONFIG.clickExplosionForce,
      CONFIG.clickExplosionRadius
    );
  }
});

stage.addEventListener("mousemove", (e) => {
  const rect = stage.getBoundingClientRect();
  pointer.x = e.clientX - rect.left;
  pointer.y = e.clientY - rect.top;
  pointer.active = true;

  stage.addEventListener("touchmove", (e) => {
  if (isEntering || !e.touches.length) return;
  const touch = e.touches[0];
  const rect = stage.getBoundingClientRect();
  pointer.x = touch.clientX - rect.left;
  pointer.y = touch.clientY - rect.top;
  pointer.active = true;
}, { passive: true });

stage.addEventListener("touchend", () => {
  pointer.active = false;
}, { passive: true });
});

stage.addEventListener("mouseleave", () => {
  pointer.active = false;
});

window.addEventListener("resize", resizeStage);

enterBtn.addEventListener("click", () => {
  if (isEntering) return;
  isEntering = true;

  const btnRect = enterBtn.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const originX = btnRect.left + btnRect.width / 2 - stageRect.left;
  const originY = btnRect.top + btnRect.height / 2 - stageRect.top;

  for (let i = 0; i < particles.length; i++) {
    particles[i].explodeFrom(originX, originY, CONFIG.explosionForce);
  }

  CONFIG.returnSpeed = 0;

  setTimeout(() => {
    welcomeScreen.classList.add("is-hidden");
    document.body.classList.remove("is-locked");
    document.body.classList.remove("is-entered");
    requestAnimationFrame(() => {
      document.body.classList.add("is-entered");
    });
  }, 220);
});

window.addEventListener("DOMContentLoaded", () => {
  resizeStage();
  animate();

  const carousel = document.getElementById("banner-carousel");
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const dotsContainer = document.getElementById("carousel-dots");

  if (!carousel || !track) return;

  const slides = Array.from(track.children);
  const totalSlides = slides.length;
  let currentIndex = 0;
  let autoPlayTimer = null;
  const AUTO_PLAY_MS = 4500; // Cambia de imagen cada 4.5 segundos

  // Genera los puntos indicadores automáticamente según la cantidad de fotos
  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Ir a imagen ${index + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(index);
      restartAutoPlay();
    });
    dotsContainer.appendChild(dot);
    return dot;
  });

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = (index + totalSlides) % totalSlides;
    updateCarousel();
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, AUTO_PLAY_MS);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  function restartAutoPlay() {
    startAutoPlay();
  }

  prevBtn.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
    restartAutoPlay();
  });

  nextBtn.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
    restartAutoPlay();
  });

  // Pausa el avance automático cuando el cursor está encima del banner
  carousel.addEventListener("mouseenter", stopAutoPlay);
  carousel.addEventListener("mouseleave", startAutoPlay);

  // Soporte táctil (deslizar con el dedo en celular)
  let touchStartX = 0;
  carousel.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
    stopAutoPlay();
  }, { passive: true });

  carousel.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
    }
    startAutoPlay();
  }, { passive: true });

  updateCarousel();
  startAutoPlay();

  // === SISTEMA DE CÓDIGOS SECRETOS ===
  const secretForm = document.getElementById("secret-form");
  const secretInput = document.getElementById("secret-input");
  const terminalFeedback = document.getElementById("terminal-feedback");
  const terminalBox = document.querySelector(".secret-terminal");
  const fxOverlay = document.getElementById("fx-overlay");
  const fxCtx = fxOverlay ? fxOverlay.getContext("2d") : null;

  let matrixAnimId = null;
  let matrixTimeout = null;

  function setFeedback(message, type = "") {
    if (!terminalFeedback) return;
    terminalFeedback.className = "terminal-feedback";
    if (type) terminalFeedback.classList.add(type);
    terminalFeedback.innerHTML = message;
  }

  function stopMatrixRain() {
    if (matrixAnimId) {
      cancelAnimationFrame(matrixAnimId);
      matrixAnimId = null;
    }
    if (matrixTimeout) {
      clearTimeout(matrixTimeout);
      matrixTimeout = null;
    }
    if (fxOverlay) {
      fxOverlay.classList.remove("is-active");
    }
  }

  function startMatrixRain(durationMs = 7000) {
    if (!fxOverlay || !fxCtx) return;
    stopMatrixRain();

    fxOverlay.width = window.innerWidth;
    fxOverlay.height = window.innerHeight;
    fxOverlay.classList.add("is-active");

    const chars = "01アイウエオカキクケコ@#$%&*+=-<>";
    const fontSizeFx = 16;
    const columns = Math.floor(fxOverlay.width / fontSizeFx);
    const drops = Array(columns).fill(1);

    function drawMatrix() {
      fxCtx.fillStyle = "rgba(13, 6, 10, 0.14)";
      fxCtx.fillRect(0, 0, fxOverlay.width, fxOverlay.height);

      fxCtx.font = `${fontSizeFx}px "Courier New", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        fxCtx.fillStyle = Math.random() > 0.85 ? "#ffe6f2" : "#ff1e8a";
        fxCtx.fillText(text, i * fontSizeFx, drops[i] * fontSizeFx);

        if (drops[i] * fontSizeFx > fxOverlay.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      matrixAnimId = requestAnimationFrame(drawMatrix);
    }

    drawMatrix();
    matrixTimeout = setTimeout(stopMatrixRain, durationMs);
  }

  function triggerGlitchAgain() {
    document.body.classList.remove("is-entered");
    void document.body.offsetWidth; // Fuerza reinicio de animación CSS
    document.body.classList.add("is-entered");
  }

  function resetAllEffects() {
    stopMatrixRain();
    document.body.classList.remove("fx-overload", "fx-invert");
  }

  const romanOverlay = document.getElementById("roman-video-overlay");
  const romanVideo = document.getElementById("roman-video");
  let microGlitchTimer = null;

  function stopMicroGlitches() {
    if (microGlitchTimer) {
      clearInterval(microGlitchTimer);
      microGlitchTimer = null;
    }
    if (romanOverlay) {
      romanOverlay.classList.remove("is-micro-glitch");
    }
  }

  function startForRomanSequence() {
    if (!romanOverlay || !romanVideo) return;

    resetAllEffects();
    stopMicroGlitches();

    romanOverlay.classList.remove("is-final-glitch", "is-crt-off");
    romanOverlay.classList.add("is-playing");

    romanVideo.currentTime = 0;
    romanVideo.muted = false;
    romanVideo.play().catch(() => {
      // Si el navegador bloquea audio sin interacción directa, reproduce silenciado
      romanVideo.muted = true;
      romanVideo.play();
    });

    // Dispara pequeños glitches aleatorios mientras dura el video
    microGlitchTimer = setInterval(() => {
      if (romanVideo.paused || romanVideo.ended) return;
      if (Math.random() > 0.35) {
        romanOverlay.classList.remove("is-micro-glitch");
        void romanOverlay.offsetWidth;
        romanOverlay.classList.add("is-micro-glitch");
        setTimeout(() => {
          romanOverlay.classList.remove("is-micro-glitch");
        }, 230);
      }
    }, 1100);

    // Al terminar el video: glitch grande -> apagado TV antigua -> recarga
    romanVideo.onended = () => {
      stopMicroGlitches();
      romanOverlay.classList.add("is-final-glitch");

      setTimeout(() => {
        romanOverlay.classList.remove("is-final-glitch");
        romanOverlay.classList.add("is-crt-off");

        setTimeout(() => {
          window.location.reload();
        }, 850);
      }, 550);
    };
  }

  // Diccionario de códigos secretos: agrega aquí los que quieras
  const SECRET_CODES = {
    HELP: () => {
      setFeedback(
        "Códigos disponibles: <code>GLITCH</code>, <code>MATRIX</code>, <code>OVERLOAD</code>, <code>INVERT</code>, <code>ASCII</code>, <code>RESET</code>, <code>FOR_ROMAN</code>",
        "is-success"
      );
    },
    GLITCH: () => {
      triggerGlitchAgain();
      setFeedback("Evento activado: <code>[GLITCH_PULSE]</code> interferencia ejecutada.", "is-success");
    },
    MATRIX: () => {
      startMatrixRain(7000);
      setFeedback("Evento activado: <code>[NEON_RAIN]</code> cascada de datos durante 7s.", "is-success");
    },
    OVERLOAD: () => {
      document.body.classList.remove("fx-overload");
      void document.body.offsetWidth;
      document.body.classList.add("fx-overload");
      setFeedback("ALERTA: <code>[SYSTEM_OVERLOAD]</code> sobrecarga de energía en curso.", "is-success");
      setTimeout(() => document.body.classList.remove("fx-overload"), 2400);
    },
    INVERT: () => {
      const active = document.body.classList.toggle("fx-invert");
      setFeedback(
        active
          ? "Evento activado: <code>[INVERT_MODE]</code> polaridad invertida."
          : "Evento desactivado: polaridad restaurada.",
        "is-success"
      );
    },
    ASCII: () => {
      // Restaura la pantalla de bienvenida ASCII
      isEntering = false;
      CONFIG.returnSpeed = 0.0007;
      resizeStage();
      welcomeScreen.classList.remove("is-hidden");
      setFeedback("Portal ASCII reactivado.", "is-success");
    },
    RESET: () => {
      resetAllEffects();
      setFeedback("Sistema limpio: todos los efectos han sido restablecidos.", "is-success");
    },
    FOR_ROMAN: () => {
      setFeedback("TRANSMISIÓN ENTRANTE: <code>[FOR_ROMAN]</code>...", "is-success");
      startForRomanSequence();
    },
  };

  if (secretForm && secretInput) {
    secretForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawCode = secretInput.value.trim().toUpperCase();
      if (!rawCode) return;

      if (SECRET_CODES[rawCode]) {
        SECRET_CODES[rawCode]();
      } else {
        setFeedback(`Acceso denegado: código <code>"${rawCode}"</code> no reconocido. Prueba <code>HELP</code>.`, "is-error");
        if (terminalBox) {
          terminalBox.classList.remove("shake-error");
          void terminalBox.offsetWidth;
          terminalBox.classList.add("shake-error");
        }
      }

      secretInput.value = "";
    });
  }
});