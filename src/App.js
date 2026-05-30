import React, { useState, useEffect, useRef } from "react";
import { PHOTOS as P } from "./photos";

const COUNTRIES = [
  {code:"ZA",name:"South Africa",flag:"🇿🇦",currency:"ZAR",symbol:"R",payNote:"EFT / PayFast",phone:"+27"},
  {code:"US",name:"United States",flag:"🇺🇸",currency:"USD",symbol:"$",payNote:"Stripe",phone:"+1"},
  {code:"GB",name:"United Kingdom",flag:"🇬🇧",currency:"GBP",symbol:"£",payNote:"Stripe",phone:"+44"},
  {code:"AU",name:"Australia",flag:"🇦🇺",currency:"AUD",symbol:"A$",payNote:"Stripe",phone:"+61"},
  {code:"NZ",name:"New Zealand",flag:"🇳🇿",currency:"NZD",symbol:"NZ$",payNote:"Stripe",phone:"+64"},
];

const SELLERS = [
  {id:"s1",name:"Senobia",handle:"senobia.closet",avatar:"👩🏽",verified:true,followers:1240,sales:87,rating:4.9,accuracy:98,reviews:64,bio:"Pre-loved gems. Hartenbos. First order: FIRST10 for 10% off",badge:"Top Seller",country:"ZA"},
  {id:"s2",name:"Reinhardt",handle:"reinhardt.fits",avatar:"👨🏼",verified:true,followers:340,sales:12,rating:4.7,accuracy:95,reviews:9,bio:"Clearing the wardrobe. Quality gear.",badge:"Rising",country:"ZA"},
  {id:"s3",name:"Chloe M",handle:"chloe.style",avatar:"👩🏻",verified:false,followers:88,sales:4,rating:4.2,accuracy:88,reviews:3,bio:"Student seller. Mossel Bay.",badge:"New",country:"ZA"},
  {id:"s4",name:"Ashraf K",handle:"ashraf.street",avatar:"👨🏾",verified:false,followers:210,sales:23,rating:4.6,accuracy:93,reviews:18,bio:"Streetwear. George.",badge:"Active",country:"ZA"},
];

const LISTINGS = [
  {id:1,sellerId:"s1",title:"Rose Print Dress",price:180,shipping:45,size:"M",category:"Women",condition:"Like New",img:P.dress,emoji:"👗",desc:"Worn once. No marks. Ties at waist.",likes:47,saves:12,views:203,sold:false,story:true,storyExpiry:Date.now()+86400000,timestamp:Date.now()-3600000,location:"Hartenbos",country:"ZA",reviews:[]},
  {id:2,sellerId:"s2",title:"RVCA Tee",price:120,shipping:35,size:"M",category:"Men",condition:"Used - Good",img:P.rvca,emoji:"👕",desc:"Worn a few times. No stains. Good shape.",likes:23,saves:8,views:98,sold:false,story:false,storyExpiry:0,timestamp:Date.now()-7200000,location:"Hartenbos",country:"ZA",reviews:[]},
  {id:3,sellerId:"s1",title:"Black Platform Heels",price:320,shipping:55,size:"UK 6",category:"Women",condition:"Like New",img:P.heels,emoji:"👠",desc:"Worn twice indoors. No scuffs.",likes:89,saves:31,views:412,sold:false,story:true,storyExpiry:Date.now()+43200000,timestamp:Date.now()-1800000,location:"Hartenbos",country:"ZA",reviews:[]},
  {id:4,sellerId:"s4",title:"Cargo Pants",price:220,shipping:50,size:"S",category:"Women",condition:"Used - Good",img:P.cargo,emoji:"👖",desc:"Multi-pocket. Worn a season. Good condition.",likes:34,saves:9,views:156,sold:false,story:true,storyExpiry:Date.now()+72000000,timestamp:Date.now()-5400000,location:"George",country:"ZA",reviews:[]},
  {id:5,sellerId:"s3",title:"Floral Mini Dress",price:140,shipping:40,size:"S",category:"Women",condition:"Like New",img:P.floral,emoji:"👗",desc:"Wore it twice. Vibrant print.",likes:19,saves:6,views:77,sold:false,story:false,storyExpiry:0,timestamp:Date.now()-10800000,location:"Mossel Bay",country:"ZA",reviews:[]},
  {id:6,sellerId:"s2",title:"Green Sneakers",price:350,shipping:55,size:"UK 7",category:"Women",condition:"Like New",img:P.sneakers,emoji:"👟",desc:"Barely worn. Mint condition.",likes:41,saves:14,views:188,sold:false,story:false,storyExpiry:0,timestamp:Date.now()-14400000,location:"Hartenbos",country:"ZA",reviews:[]},
  {id:7,sellerId:"s1",title:"Linen Wide Pants",price:220,shipping:45,size:"M",category:"Women",condition:"Like New",img:P.linen,emoji:"👖",desc:"Light and breathable. Perfect summer.",likes:15,saves:4,views:63,sold:false,story:false,storyExpiry:0,timestamp:Date.now()-86400000,location:"Hartenbos",country:"ZA",reviews:[{author:"Kyle",rating:5,text:"Exactly as described",date:"2 days ago"}]},
  {id:8,sellerId:"s4",title:"RVCA Beanie",price:120,shipping:35,size:"One Size",category:"Accessories",condition:"Used - Good",img:P.beanie,emoji:"🧢",desc:"Worn a season. Washed and clean.",likes:28,saves:7,views:91,sold:false,story:false,storyExpiry:0,timestamp:Date.now()-18000000,location:"George",country:"ZA",reviews:[]},
];

const DONATE_CAUSES = [
  {id:"d1",emoji:"🎒",title:"School Uniforms",desc:"Every R50 dresses one child.",raised:8420,goal:15000,donors:127},
  {id:"d2",emoji:"👔",title:"Interview Ready",desc:"Work clothes for job seekers.",raised:3900,goal:10000,donors:64},
  {id:"d3",emoji:"🧥",title:"Winter Warmth",desc:"Winter gear for flood survivors in the Garden Route.",raised:12100,goal:20000,donors:203},
];

const CATEGORIES = ["All","Women","Men","Kids","Accessories"];
const CONDITIONS = ["New with tags","Like New","Used - Good","Used - Fair","Used - Poor"];
const COND_COLOR = {"New with tags":"#7c3aed","Like New":"#22c55e","Used - Good":"#f59e0b","Used - Fair":"#f97316","Used - Poor":"#dc2626"};
const EMOJIS = ["👗","👕","👖","👟","🧥","👒","🧢","🎒","👔","🧣"];
const timeAgo = ts=>{const d=Date.now()-ts;if(d<60000)return"just now";if(d<3600000)return Math.floor(d/60000)+"m ago";if(d<86400000)return Math.floor(d/3600000)+"h ago";return Math.floor(d/86400000)+"d ago";};
const storyLeft = e=>{const l=e-Date.now();if(l<=0)return null;const h=Math.floor(l/3600000);return h>0?h+"h left":Math.floor(l/60000)+"m left";};
const scoreOf = s=>Math.round(s.accuracy*0.3+Math.min(s.sales/100,1)*30+Math.min(s.followers/2000,1)*20+s.rating*4);

export default function App() {
  const [country,setCountry] = useState(null);
  const [tab,setTab] = useState("feed");
  const [listings,setListings] = useState(LISTINGS);
  const [liked,setLiked] = useState([]);
  const [saved,setSaved] = useState([]);
  const [focusItem,setFocusItem] = useState(null);
  const [focusSeller,setFocusSeller] = useState(null);
  const [story,setStory] = useState(null);
  const [filterCat,setFilterCat] = useState("All");
  const [searchQ,setSearchQ] = useState("");
  const [order,setOrder] = useState(null);
  const [cur] = useState(SELLERS[1]);
  const [toast,setToast] = useState(null);
  const [sellStep,setSellStep] = useState(1);
  const [nl,setNl] = useState({title:"",price:"",shipping:"",size:"",category:"Women",condition:"Like New",desc:"",emoji:"👗",uploadedImg:null,photoMode:null,aiProcessing:false,aiDone:false});
  const [inbox] = useState([
    {id:1,from:"s1",text:"Hey, still available?",item:"Black Platform Heels",time:"2m ago",unread:true},
    {id:2,from:"s3",text:"Is the size S still there?",item:"Cargo Pants",time:"1h ago",unread:true},
    {id:3,from:"s4",text:"Thanks for the purchase",item:"Linen Wide Pants",time:"2d ago",unread:false},
  ]);
  const [chatMsgs,setChatMsgs] = useState({
    1:[{from:"s1",text:"Hey, still available?"},{from:"me",text:"Yes it is!"}],
    2:[{from:"s3",text:"Is the size S still there?"}],
    3:[{from:"s4",text:"Thanks for the purchase"},{from:"me",text:"Thanks for buying!"}],
  });
  const [activeChat,setActiveChat] = useState(null);
  const [reply,setReply] = useState("");

  const showToast = m=>{setToast(m);setTimeout(()=>setToast(null),2800);};
  const getSeller = id=>SELLERS.find(s=>s.id===id);
  const ctry = country?COUNTRIES.find(c=>c.code===country):COUNTRIES[0];
  const sym = ctry.symbol;
  const toggleLike = id=>{const on=liked.includes(id);setLiked(on?liked.filter(x=>x!==id):[...liked,id]);setListings(p=>p.map(l=>l.id===id?{...l,likes:l.likes+(on?-1:1)}:l));};
  const toggleSave = id=>{const on=saved.includes(id);setSaved(on?saved.filter(x=>x!==id):[...saved,id]);showToast(on?"Removed":"Saved ♡");};
  const feedItems = listings.filter(l=>!l.sold&&(filterCat==="All"||l.category===filterCat)&&l.country===(country||"ZA")).sort((a,b)=>b.timestamp-a.timestamp);
  const storyItems = listings.filter(l=>l.story&&l.storyExpiry>Date.now()&&l.country===(country||"ZA"));

  const submitListing = ()=>{
    const item={id:Date.now(),sellerId:cur.id,title:nl.title,price:Number(nl.price),shipping:Number(nl.shipping)||0,size:nl.size,category:nl.category,condition:nl.condition,img:nl.uploadedImg||null,emoji:nl.emoji,desc:nl.desc,likes:0,saves:0,views:0,sold:false,story:true,storyExpiry:Date.now()+86400000,timestamp:Date.now(),location:"Hartenbos",country:country||"ZA",reviews:[]};
    setListings(p=>[item,...p]);
    setNl({title:"",price:"",shipping:"",size:"",category:"Women",condition:"Like New",desc:"",emoji:"👗",uploadedImg:null,photoMode:null,aiProcessing:false,aiDone:false});
    setSellStep(1);setTab("feed");showToast("Listing live!");
  };

  const C={bg:"#fff",sf:"#f8f8f8",br:"#e8e8e8",tx:"#0a0a0a",mu:"#888",fa:"#ccc",ac:"#0a0a0a",at:"#fff",gr:"#16a34a",re:"#dc2626",th:64,hh:56};
  const inp={width:"100%",background:C.sf,border:"1px solid "+C.br,borderRadius:10,padding:"11px 14px",fontSize:14,outline:"none",color:C.tx,fontFamily:"DM Sans,sans-serif"};
  const btnS=ok=>({width:"100%",background:ok?C.ac:C.br,color:ok?C.at:C.fa,border:"none",borderRadius:14,padding:14,fontWeight:700,fontSize:15,cursor:ok?"pointer":"not-allowed"});
  const shell={position:"fixed",inset:0,display:"flex",flexDirection:"column",background:C.bg,fontFamily:"DM Sans,sans-serif",maxWidth:430,margin:"0 auto",overflow:"hidden"};
  const css=`@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap');*{box-sizing:border-box;margin:0;padding:0;}body{background:#fff;}::-webkit-scrollbar{width:0;}input,textarea,select{font-family:DM Sans,sans-serif;}@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}@keyframes ring{0%{background-position:0%}100%{background-position:200%}}@keyframes spin{to{transform:rotate(360deg)}}.fc{animation:fadeUp 0.35s ease both;}.ring{background:linear-gradient(90deg,#f97316,#ec4899,#8b5cf6,#f97316);background-size:200%;animation:ring 2.5s linear infinite;}.spin{display:inline-block;width:18px;height:18px;border:2px solid #eee;border-top-color:#000;border-radius:50%;animation:spin 0.7s linear infinite;}`;

  const Hdr = ({title,back,right})=>(
    <div style={{height:C.hh,borderBottom:"1px solid "+C.br,display:"flex",alignItems:"center",padding:"0 16px",gap:12,background:C.bg,flexShrink:0}}>
      {back&&<button onClick={back} style={{background:"none",border:"none",fontSize:20,cursor:"pointer",paddingRight:8}}>←</button>}
      <span style={{fontFamily:"DM Serif Display,serif",fontSize:22,flex:1}}>{title}</span>
      {right}
    </div>
  );

  const Img = ({src,alt,style})=>src?<img src={src} alt={alt||""} style={{width:"100%",height:"100%",objectFit:"cover",...style}}/>:null;

  if(!country) return (
    <div style={shell}>
      <style>{css}</style>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"32px 24px",overflowY:"auto"}}>
        <div style={{fontFamily:"DM Serif Display,serif",fontSize:44,marginBottom:4}}>Threads</div>
        <div style={{color:C.mu,fontSize:15,marginBottom:8,textAlign:"center"}}>Pre-loved fashion marketplace</div>
        <div style={{color:C.fa,fontSize:12,marginBottom:32,textAlign:"center"}}>Buy and sell within your country</div>
        <div style={{width:"100%",display:"flex",flexDirection:"column",gap:10}}>
          {COUNTRIES.map(c=>(
            <button key={c.code} onClick={()=>setCountry(c.code)} style={{background:C.sf,border:"1px solid "+C.br,borderRadius:16,padding:"16px 20px",display:"flex",alignItems:"center",gap:14,cursor:"pointer",textAlign:"left",width:"100%"}}>
              <span style={{fontSize:32}}>{c.flag}</span>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:16}}>{c.name}</div>
                <div style={{fontSize:13,color:C.mu}}>{c.currency} · {c.payNote}</div>
              </div>
              <span style={{color:C.fa,fontSize:20}}>›</span>
            </button>
          ))}
        </div>
        <div style={{marginTop:24,fontSize:12,color:C.fa,textAlign:"center"}}>🌍 Global expansion in progress</div>
      </div>
    </div>
  );

  const StoryViewer = ()=>{
    if(!story) return null;
    const all=listings.filter(l=>l.story&&l.storyExpiry>Date.now()&&l.country===(country||"ZA"));
    const sids=[...new Set(all.map(l=>l.sellerId))];
    const grouped=sids.map(sid=>all.filter(l=>l.sellerId===sid));
    const init=sids.indexOf(story.sellerId);
    const [si,setSi]=useState(init>=0?init:0);
    const [ii,setIi]=useState(0);
    const [prog,setProg]=useState(0);
    const ref=useRef(null);
    const grp=grouped[si]||[];
    const item=grp[ii]||story;
    const seller=getSeller(item?.sellerId);
    const goNext=()=>{setProg(0);if(ii<grp.length-1)setIi(i=>i+1);else if(si<grouped.length-1){setSi(s=>s+1);setIi(0);}else setStory(null);};
    const goPrev=()=>{setProg(0);if(ii>0)setIi(i=>i-1);else if(si>0){setSi(s=>s-1);setIi(0);}};
    useEffect(()=>{setProg(0);clearInterval(ref.current);ref.current=setInterval(()=>setProg(p=>{if(p>=100){goNext();return 0;}return p+1.67;}),100);return()=>clearInterval(ref.current);},[si,ii]);
    if(!item) return null;
    return (
      <div style={{position:"fixed",inset:0,background:"#111",zIndex:300,display:"flex",flexDirection:"column",maxWidth:430,margin:"0 auto",userSelect:"none"}}>
        <div style={{display:"flex",gap:3,margin:"14px 14px 0"}}>
          {grp.map((_,i)=>(
            <div key={i} style={{flex:1,height:2.5,background:"rgba(255,255,255,0.2)",borderRadius:2,overflow:"hidden"}}>
              <div style={{height:"100%",background:"#fff",borderRadius:2,width:i<ii?"100%":i===ii?prog+"%":"0%",transition:i===ii?"width 0.1s linear":"none"}}/>
            </div>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"12px 16px 6px"}}>
          <div style={{fontSize:24}}>{seller?.avatar}</div>
          <div style={{flex:1}}>
            <div style={{color:"#fff",fontWeight:700,fontSize:14}}>{seller?.handle}</div>
            <div style={{color:"rgba(255,255,255,0.45)",fontSize:11}}>{storyLeft(item.storyExpiry)} left · {si+1}/{grouped.length} sellers</div>
          </div>
          <button onClick={()=>setStory(null)} style={{background:"rgba(255,255,255,0.12)",border:"none",color:"#fff",fontSize:15,cursor:"pointer",borderRadius:"50%",width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
        </div>
        <div style={{flex:1,position:"relative",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,padding:"0 52px"}}>
          <div onClick={goPrev} style={{position:"absolute",left:0,top:0,width:"35%",height:"100%",zIndex:10,cursor:"pointer"}}/>
          <div onClick={goNext} style={{position:"absolute",right:0,top:0,width:"35%",height:"100%",zIndex:10,cursor:"pointer"}}/>
          {item.img
            ? <img src={item.img} alt={item.title} style={{width:220,height:220,objectFit:"cover",borderRadius:16,boxShadow:"0 8px 32px rgba(0,0,0,0.5)"}}/>
            : <div style={{fontSize:100}}>{item.emoji}</div>
          }
          <div style={{color:"#fff",fontSize:22,fontFamily:"DM Serif Display,serif",textAlign:"center"}}>{item.title}</div>
          <div style={{color:"rgba(255,255,255,0.65)",fontSize:13,textAlign:"center"}}>{item.desc?.slice(0,80)}</div>
          <div style={{color:"#fff",fontSize:34,fontWeight:800}}>{sym}{item.price}</div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"}}>
            {["Size "+item.size,item.condition,item.category].map(t=><span key={t} style={{background:"rgba(255,255,255,0.1)",color:"rgba(255,255,255,0.85)",borderRadius:20,padding:"4px 12px",fontSize:12}}>{t}</span>)}
          </div>
        </div>
        <div style={{padding:"0 18px 44px",display:"flex",gap:10}}>
          <button onClick={()=>{setStory(null);setFocusItem(item);}} style={{flex:1,background:"rgba(255,255,255,0.1)",color:"#fff",border:"1px solid rgba(255,255,255,0.2)",borderRadius:14,padding:13,fontWeight:700,fontSize:14,cursor:"pointer"}}>View Listing</button>
          <button onClick={()=>{setStory(null);setOrder(item);}} style={{flex:1,background:"#fff",color:"#000",border:"none",borderRadius:14,padding:13,fontWeight:800,fontSize:14,cursor:"pointer"}}>I Want This</button>
        </div>
      </div>
    );
  };

  const StoriesBar = ()=>{
    const sids=[...new Set(storyItems.map(l=>l.sellerId))];
    const groups=sids.map(sid=>({seller:getSeller(sid),first:storyItems.find(l=>l.sellerId===sid),count:storyItems.filter(l=>l.sellerId===sid).length}));
    return (
      <div style={{display:"flex",gap:14,padding:"14px 16px 10px",overflowX:"auto",flexShrink:0,borderBottom:"1px solid "+C.br}}>
        {groups.map(({seller,first,count})=>(
          <div key={seller?.id} onClick={()=>setStory(first)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:"pointer",flexShrink:0}}>
            <div style={{position:"relative"}}>
              <div className="ring" style={{width:60,height:60,borderRadius:"50%",padding:2.5,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <div style={{width:"100%",height:"100%",borderRadius:"50%",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,overflow:"hidden"}}>
                  {first?.img?<img src={first.img} alt="" style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%"}}/>:seller?.avatar}
                </div>
              </div>
              {count>1&&<div style={{position:"absolute",bottom:0,right:0,background:C.ac,color:C.at,borderRadius:"50%",width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,border:"2px solid "+C.bg}}>{count}</div>}
            </div>
            <span style={{fontSize:11,color:C.tx,fontWeight:600,maxWidth:60,textAlign:"center",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{seller?.handle?.split(".")[0]}</span>
            <span style={{fontSize:10,color:C.mu}}>{storyLeft(first?.storyExpiry)}</span>
          </div>
        ))}
        {groups.length===0&&<div style={{color:C.fa,fontSize:13,padding:"8px 0"}}>No active stories</div>}
      </div>
    );
  };

  const FeedCard = ({item})=>{
    const seller=getSeller(item.sellerId);
    const isLiked=liked.includes(item.id);
    const isSaved=saved.includes(item.id);
    return (
      <div className="fc" style={{borderBottom:"1px solid "+C.br}}>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"12px 16px 8px"}}>
          <div onClick={()=>setFocusSeller(seller)} style={{width:38,height:38,borderRadius:"50%",background:item.story?"linear-gradient(135deg,#f97316,#ec4899)":C.br,display:"flex",alignItems:"center",justifyContent:"center",padding:item.story?2:0,cursor:"pointer",flexShrink:0}}>
            <div style={{width:"100%",height:"100%",borderRadius:"50%",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{seller?.avatar}</div>
          </div>
          <div onClick={()=>setFocusSeller(seller)} style={{flex:1,cursor:"pointer"}}>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <span style={{fontWeight:600,fontSize:14}}>{seller?.handle}</span>
              {seller?.verified&&<span style={{fontSize:11,color:"#3b82f6"}}>✓</span>}
              <span style={{fontSize:10,background:C.sf,borderRadius:5,padding:"1px 5px",color:C.mu}}>{seller?.badge}</span>
            </div>
            <div style={{fontSize:12,color:C.mu}}>{item.location} · {timeAgo(item.timestamp)}</div>
          </div>
          <span style={{fontSize:12,color:C.mu,background:C.sf,borderRadius:6,padding:"3px 8px"}}>{item.category}</span>
        </div>
        <div onClick={()=>setFocusItem(item)} style={{background:C.sf,aspectRatio:"4/3",display:"flex",alignItems:"center",justifyContent:"center",fontSize:96,cursor:"pointer",position:"relative",overflow:"hidden"}}>
          {item.img?<img src={item.img} alt={item.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span>{item.emoji}</span>}
          {item.sold&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.55)",display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{color:"#fff",fontWeight:800,fontSize:26,border:"3px solid #fff",borderRadius:10,padding:"6px 18px",transform:"rotate(-12deg)"}}>SOLD</div></div>}
          <div style={{position:"absolute",top:10,right:10,background:"rgba(0,0,0,0.72)",color:"#fff",borderRadius:20,padding:"4px 12px",fontSize:13,fontWeight:700}}>{sym}{item.price}</div>
          <div style={{position:"absolute",bottom:10,left:10,background:"rgba(0,0,0,0.72)",color:COND_COLOR[item.condition],borderRadius:20,padding:"3px 10px",fontSize:11,fontWeight:600}}>{item.condition}</div>
        </div>
        <div style={{display:"flex",alignItems:"center",padding:"10px 14px",gap:14}}>
          <button onClick={()=>toggleLike(item.id)} style={{background:"none",border:"none",cursor:"pointer",fontSize:21,display:"flex",alignItems:"center",gap:4}}>
            <span style={{color:isLiked?C.re:C.tx}}>{isLiked?"♥":"♡"}</span>
            <span style={{fontSize:13,color:C.mu}}>{item.likes}</span>
          </button>
          <button onClick={()=>setFocusItem(item)} style={{background:"none",border:"none",cursor:"pointer",fontSize:19,display:"flex",alignItems:"center",gap:4}}>
            <span>💬</span><span style={{fontSize:13,color:C.mu}}>{item.reviews.length}</span>
          </button>
          <button onClick={()=>toggleSave(item.id)} style={{background:"none",border:"none",cursor:"pointer",fontSize:19}}>
            <span style={{color:isSaved?C.ac:C.fa}}>{isSaved?"🔖":"🏷"}</span>
          </button>
          <span style={{marginLeft:"auto",fontSize:12,color:C.fa}}>{item.views} views</span>
          {!item.sold&&<button onClick={()=>setOrder(item)} style={{background:C.ac,color:C.at,border:"none",borderRadius:20,padding:"7px 16px",fontWeight:700,fontSize:13,cursor:"pointer"}}>I Want This</button>}
        </div>
        <div style={{padding:"0 16px 14px"}}>
          <span style={{fontWeight:600,fontSize:14}}>{item.title}</span>
          <span style={{color:C.mu,fontSize:14}}> · Size {item.size}</span>
          <div style={{fontSize:13,color:C.mu,marginTop:3,lineHeight:1.5}}>{item.desc?.slice(0,80)}</div>
        </div>
      </div>
    );
  };

  const ItemDetail = ()=>{
    const item=focusItem;
    if(!item) return null;
    const seller=getSeller(item.sellerId);
    const [rv,setRv]=useState({rating:5,text:""});
    const [showRv,setShowRv]=useState(false);
    const submitRv=()=>{
      if(!rv.text) return;
      const r={author:cur.name,rating:rv.rating,text:rv.text,date:"just now"};
      setListings(p=>p.map(l=>l.id===item.id?{...l,reviews:[...l.reviews,r]}:l));
      setFocusItem({...item,reviews:[...item.reviews,r]});
      setRv({rating:5,text:""});setShowRv(false);showToast("Review posted!");
    };
    return (
      <div style={{position:"fixed",inset:0,background:C.bg,zIndex:200,display:"flex",flexDirection:"column",maxWidth:430,margin:"0 auto",animation:"slideUp 0.3s ease"}}>
        <Hdr title={item.title} back={()=>setFocusItem(null)} right={!item.sold&&<button onClick={()=>setOrder(item)} style={{background:C.ac,color:C.at,border:"none",borderRadius:20,padding:"7px 16px",fontWeight:700,fontSize:13,cursor:"pointer"}}>I Want This</button>}/>
        <div style={{flex:1,overflowY:"auto"}}>
          <div style={{background:C.sf,aspectRatio:"1",display:"flex",alignItems:"center",justifyContent:"center",fontSize:110,position:"relative",overflow:"hidden"}}>
            {item.img?<img src={item.img} alt={item.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span>{item.emoji}</span>}
            {item.sold&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{color:"#fff",fontWeight:800,fontSize:30,border:"3px solid #fff",borderRadius:10,padding:"8px 24px",transform:"rotate(-12deg)"}}>SOLD</div></div>}
          </div>
          <div style={{padding:20}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
              <div>
                <div style={{fontSize:20,fontFamily:"DM Serif Display,serif",marginBottom:2}}>{item.title}</div>
                <div style={{fontSize:13,color:C.mu}}>Size {item.size} · {item.category} · {item.location}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:24,fontWeight:800}}>{sym}{item.price}</div>
                <div style={{fontSize:12,color:C.mu}}>+{sym}{item.shipping} shipping</div>
              </div>
            </div>
            <div style={{display:"inline-block",background:COND_COLOR[item.condition]+"22",color:COND_COLOR[item.condition],borderRadius:8,padding:"3px 10px",fontSize:12,fontWeight:600,marginBottom:14}}>{item.condition}</div>
            <p style={{fontSize:14,color:C.mu,lineHeight:1.7,marginBottom:18}}>{item.desc}</p>
            <div style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:12,padding:"12px 14px",marginBottom:18,display:"flex",gap:10}}>
              <span style={{fontSize:20}}>🔒</span>
              <div>
                <div style={{fontWeight:700,fontSize:13,color:"#166534"}}>Threads Buyer Protection</div>
                <div style={{fontSize:12,color:"#16a34a"}}>Full payment held until you confirm receipt · 72hr dispute window</div>
              </div>
            </div>
            <div onClick={()=>{setFocusItem(null);setFocusSeller(seller);}} style={{background:C.sf,borderRadius:14,padding:16,display:"flex",alignItems:"center",gap:12,cursor:"pointer",marginBottom:18}}>
              <div style={{fontSize:34}}>{seller?.avatar}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600}}>{seller?.name} {seller?.verified&&<span style={{color:"#3b82f6",fontSize:12}}>✓</span>}</div>
                <div style={{fontSize:13,color:C.mu}}>★ {seller?.rating} · {seller?.sales} sales · {seller?.accuracy}% accuracy</div>
              </div>
              <span style={{color:C.fa,fontSize:18}}>›</span>
            </div>
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <span style={{fontWeight:600,fontSize:15}}>Reviews ({item.reviews.length})</span>
                <button onClick={()=>setShowRv(!showRv)} style={{background:C.sf,border:"1px solid "+C.br,borderRadius:20,padding:"5px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}>+ Add Review</button>
              </div>
              {showRv&&(
                <div style={{background:C.sf,borderRadius:12,padding:14,marginBottom:14}}>
                  <div style={{display:"flex",gap:6,marginBottom:10}}>
                    {[1,2,3,4,5].map(n=><button key={n} onClick={()=>setRv(r=>({...r,rating:n}))} style={{fontSize:22,background:"none",border:"none",cursor:"pointer",opacity:n<=rv.rating?1:0.25}}>★</button>)}
                  </div>
                  <textarea value={rv.text} onChange={e=>setRv(r=>({...r,text:e.target.value}))} placeholder="Describe your experience..." rows={3} style={{...inp,resize:"none",marginBottom:8}}/>
                  <button onClick={submitRv} style={{background:C.ac,color:C.at,border:"none",borderRadius:10,padding:"8px 20px",fontWeight:700,cursor:"pointer",fontSize:13}}>Post Review</button>
                </div>
              )}
              {item.reviews.length===0&&!showRv&&<div style={{color:C.mu,fontSize:14}}>No reviews yet.</div>}
              {item.reviews.map((r,i)=>(
                <div key={i} style={{marginBottom:12,paddingBottom:12,borderBottom:i<item.reviews.length-1?"1px solid "+C.br:"none"}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <span style={{fontWeight:600,fontSize:13}}>{r.author}</span>
                    <span style={{fontSize:12,color:C.mu}}>{r.date}</span>
                  </div>
                  <div style={{fontSize:13,marginBottom:4}}>{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</div>
                  <div style={{fontSize:14,color:C.mu,lineHeight:1.5}}>{r.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const SellerProfile = ({seller,onBack})=>{
    if(!seller) return null;
    const sl=listings.filter(l=>l.sellerId===seller.id);
    const sc=scoreOf(seller);
    return (
      <div style={{position:"fixed",inset:0,background:C.bg,zIndex:200,display:"flex",flexDirection:"column",maxWidth:430,margin:"0 auto",animation:"slideUp 0.3s ease"}}>
        <Hdr title="Profile" back={onBack}/>
        <div style={{flex:1,overflowY:"auto"}}>
          <div style={{padding:"24px 20px 16px",textAlign:"center",borderBottom:"1px solid "+C.br}}>
            <div style={{fontSize:60,marginBottom:8}}>{seller.avatar}</div>
            <div style={{fontFamily:"DM Serif Display,serif",fontSize:22,marginBottom:4}}>{seller.name}</div>
            <div style={{color:C.mu,fontSize:13,marginBottom:6}}>@{seller.handle}</div>
            <div style={{fontSize:13,color:C.mu,marginBottom:16,lineHeight:1.5}}>{seller.bio}</div>
            <div style={{background:C.ac,color:C.at,borderRadius:14,padding:"12px 20px",display:"inline-flex",alignItems:"center",gap:12,marginBottom:16}}>
              <div><div style={{fontSize:28,fontWeight:800}}>{sc}</div><div style={{fontSize:10,opacity:0.6}}>Threads Score</div></div>
              <div style={{width:1,height:36,background:"rgba(255,255,255,0.15)"}}/>
              <div style={{fontSize:11,opacity:0.8,textAlign:"left",lineHeight:1.9}}>★ {seller.rating}<br/>✓ {seller.accuracy}% accurate<br/>💬 {seller.reviews} reviews</div>
            </div>
            <div style={{display:"flex",justifyContent:"center",gap:32}}>
              {[["Followers",seller.followers],["Sales",seller.sales],["Active",sl.filter(l=>!l.sold).length]].map(([l,v])=>(
                <div key={l} style={{textAlign:"center"}}><div style={{fontWeight:700,fontSize:20}}>{v}</div><div style={{fontSize:12,color:C.mu}}>{l}</div></div>
              ))}
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:3,padding:3}}>
            {sl.map(item=>(
              <div key={item.id} onClick={()=>{setFocusSeller(null);setFocusItem(item);}} style={{aspectRatio:"1",background:C.sf,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,cursor:"pointer",position:"relative",borderRadius:4,overflow:"hidden"}}>
                {item.img?<img src={item.img} alt={item.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span>{item.emoji}</span>}
                {item.sold&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontSize:9,fontWeight:800}}>SOLD</span></div>}
                <div style={{position:"absolute",bottom:4,right:4,background:"rgba(0,0,0,0.65)",color:"#fff",borderRadius:8,padding:"1px 5px",fontSize:10,fontWeight:700}}>{sym}{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const OrderModal = ()=>{
    if(!order) return null;
    const seller=getSeller(order.sellerId);
    const [step,setStep]=useState(1);
    const [form,setForm]=useState({name:"",phone:"",note:""});
    const [promo,setPromo]=useState("");
    const [promoOk,setPromoOk]=useState(false);
    const [promoErr,setPromoErr]=useState(false);
    const disc=promoOk?Math.round(order.price*0.1):0;
    const grand=order.price-disc+order.shipping;
    const applyP=()=>{if(promo.trim().toUpperCase()==="FIRST10"){setPromoOk(true);setPromoErr(false);}else{setPromoErr(true);setPromoOk(false);}};
    const confirm=()=>{setListings(p=>p.map(l=>l.id===order.id?{...l,sold:true}:l));setStep(3);showToast("Order placed!");};
    if(step===3) return (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:400,display:"flex",alignItems:"flex-end",maxWidth:430,margin:"0 auto"}}>
        <div style={{background:C.bg,borderRadius:"24px 24px 0 0",padding:"32px 24px 48px",width:"100%",textAlign:"center",animation:"slideUp 0.3s ease"}}>
          <div style={{fontSize:56,marginBottom:12}}>🔒</div>
          <div style={{fontFamily:"DM Serif Display,serif",fontSize:22,marginBottom:8}}>Order Protected!</div>
          <div style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:14,padding:"14px 16px",marginBottom:16,textAlign:"left"}}>
            <div style={{fontWeight:700,fontSize:13,color:"#166534",marginBottom:8}}>Your buyer protection</div>
            {["Full payment held until you confirm receipt","72 hours to flag any issue","Seller only paid after you confirm","One account per phone number"].map(p=>(
              <div key={p} style={{fontSize:12,color:"#166534",marginBottom:5,display:"flex",gap:6}}><span>✓</span><span>{p}</span></div>
            ))}
          </div>
          <div style={{color:C.mu,fontSize:13,lineHeight:1.7,marginBottom:20}}>
            <strong style={{color:C.tx}}>{seller?.name}</strong> will WhatsApp <strong style={{color:C.tx}}>{form.phone}</strong>.<br/>
            {promoOk&&<span style={{color:C.gr}}>FIRST10 saved {sym}{disc}. </span>}
            Total: <strong style={{color:C.tx}}>{sym}{grand}</strong>
          </div>
          <button onClick={()=>{setOrder(null);setStep(1);}} style={{background:C.ac,color:C.at,border:"none",borderRadius:14,padding:"13px 40px",fontWeight:700,fontSize:15,cursor:"pointer"}}>Done</button>
        </div>
      </div>
    );
    return (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:400,display:"flex",alignItems:"flex-end",maxWidth:430,margin:"0 auto"}} onClick={()=>setOrder(null)}>
        <div style={{background:C.bg,borderRadius:"24px 24px 0 0",padding:"22px 20px 36px",width:"100%",animation:"slideUp 0.3s ease",maxHeight:"92vh",overflowY:"auto"}} onClick={e=>e.stopPropagation()}>
          <div style={{width:40,height:4,background:C.br,borderRadius:2,margin:"0 auto 18px"}}/>
          <div style={{fontFamily:"DM Serif Display,serif",fontSize:20,marginBottom:14}}>{order.title}</div>
          <div style={{background:C.sf,borderRadius:12,padding:"12px 14px",marginBottom:14}}>
            {[["Item",sym+order.price],["Shipping",sym+order.shipping],promoOk?["FIRST10","-"+sym+disc]:null,["Total",sym+grand]].filter(Boolean).map(([l,v])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5,fontWeight:l==="Total"?700:400}}>
                <span style={{color:l==="Total"?C.tx:C.mu}}>{l}</span>
                <span style={{color:l==="Total"?C.tx:C.mu}}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:12,padding:"10px 14px",marginBottom:14,display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:20}}>🔒</span>
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:13,color:"#166534"}}>Threads Buyer Protection</div>
              <div style={{fontSize:12,color:"#16a34a"}}>Full payment held until you confirm receipt</div>
            </div>
          </div>
          {[["Your Name","name","Full name"],["WhatsApp Number","phone",ctry.phone+" 83 000 0000"],["Delivery Address","note","Street, suburb, city"]].map(([label,key,ph])=>(
            <div key={key} style={{marginBottom:10}}>
              <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:3}}>{label}</div>
              <input value={form[key]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} placeholder={ph} style={inp}/>
            </div>
          ))}
          <div style={{marginBottom:16}}>
            <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:3}}>Promo Code</div>
            <div style={{display:"flex",gap:8}}>
              <input value={promo} onChange={e=>{setPromo(e.target.value);setPromoErr(false);}} placeholder="e.g. FIRST10" style={{...inp,border:"1px solid "+(promoOk?"#22c55e":promoErr?"#dc2626":C.br)}}/>
              <button onClick={applyP} style={{background:C.sf,border:"1px solid "+C.br,borderRadius:10,padding:"0 16px",fontWeight:700,fontSize:13,cursor:"pointer"}}>Apply</button>
            </div>
            {promoOk&&<div style={{color:C.gr,fontSize:12,marginTop:3}}>10% off applied!</div>}
            {promoErr&&<div style={{color:C.re,fontSize:12,marginTop:3}}>Invalid. Try FIRST10.</div>}
          </div>
          <button onClick={()=>{if(!form.name||!form.phone)return showToast("Please fill in name and number");confirm();}} style={btnS(!!(form.name&&form.phone))}>Place Protected Order · {sym}{grand}</button>
        </div>
      </div>
    );
  };

  const SellView = ()=>{
    const steps=[{n:1,label:"Photo"},{n:2,label:"Details"},{n:3,label:"Price"},{n:4,label:"Publish"}];
    const handleAI=()=>{setNl(l=>({...l,aiProcessing:true}));setTimeout(()=>setNl(l=>({...l,aiProcessing:false,aiDone:true})),3200);};
    const ok2=nl.title&&nl.size;
    const ok3=nl.price&&nl.shipping;
    return (
      <div style={{flex:1,overflowY:"auto",paddingBottom:20}}>
        <div style={{display:"flex",padding:"14px 18px 0",gap:6,marginBottom:20}}>
          {steps.map(s=>(
            <div key={s.n} style={{flex:1}}>
              <div style={{height:3,borderRadius:2,background:sellStep>=s.n?C.ac:C.br,transition:"background 0.3s"}}/>
              <div style={{fontSize:10,color:sellStep>=s.n?C.tx:C.fa,marginTop:4,fontWeight:sellStep===s.n?700:400}}>{s.label}</div>
            </div>
          ))}
        </div>
        <div style={{padding:"0 18px"}}>
          {sellStep===1&&(
            <div>
              <div style={{fontFamily:"DM Serif Display,serif",fontSize:22,marginBottom:6}}>Add a photo</div>
              <div style={{color:C.mu,fontSize:14,marginBottom:20}}>Upload your own photo or use AI ghost mannequin styling.</div>
              {!nl.photoMode&&(
                <div style={{display:"flex",flexDirection:"column",gap:12}}>
                  <button onClick={()=>setNl(l=>({...l,photoMode:"upload"}))} style={{background:C.sf,border:"2px dashed "+C.br,borderRadius:16,padding:26,textAlign:"center",cursor:"pointer"}}>
                    <div style={{fontSize:36,marginBottom:8}}>📸</div>
                    <div style={{fontWeight:700,marginBottom:4}}>Upload my own photo</div>
                    <div style={{fontSize:13,color:C.mu}}>Flat-lay, hanger or worn shot</div>
                    <div style={{fontSize:12,color:C.gr,marginTop:4}}>Free</div>
                  </button>
                  <button onClick={()=>setNl(l=>({...l,photoMode:"ai"}))} style={{background:C.ac,border:"none",borderRadius:16,padding:26,textAlign:"center",cursor:"pointer",color:C.at}}>
                    <div style={{fontSize:36,marginBottom:8}}>✨</div>
                    <div style={{fontWeight:700,marginBottom:4}}>AI Ghost Mannequin</div>
                    <div style={{fontSize:13,opacity:0.75}}>Honest styling only — condition as described</div>
                    <div style={{fontSize:12,marginTop:8,background:"rgba(255,255,255,0.15)",borderRadius:10,padding:"3px 10px",display:"inline-block"}}>R5 per use</div>
                  </button>
                </div>
              )}
              {nl.photoMode==="upload"&&(
                <div>
                  <div style={{background:C.sf,border:"2px dashed "+C.br,borderRadius:16,padding:20,textAlign:"center",marginBottom:16}}>
                    <input type="file" accept="image/*" id="imgup" style={{display:"none"}} onChange={e=>{const file=e.target.files[0];if(file){const r=new FileReader();r.onload=ev=>setNl(l=>({...l,uploadedImg:ev.target.result}));r.readAsDataURL(file);}}}/>
                    <label htmlFor="imgup" style={{cursor:"pointer",display:"block"}}>
                      {nl.uploadedImg
                        ?<img src={nl.uploadedImg} alt="upload" style={{width:"100%",maxHeight:200,objectFit:"cover",borderRadius:10}}/>
                        :<div><div style={{fontSize:48}}>📷</div><div style={{fontWeight:600,marginTop:8,marginBottom:4}}>Tap to choose photo</div><div style={{fontSize:13,color:C.mu}}>Your real photo will show in the feed</div></div>
                      }
                    </label>
                  </div>
                  <div style={{fontSize:13,color:C.mu,marginBottom:8,fontWeight:600}}>Or pick an icon:</div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
                    {EMOJIS.map(e=><button key={e} onClick={()=>setNl(l=>({...l,emoji:e}))} style={{fontSize:24,padding:8,background:nl.emoji===e?C.ac:C.sf,border:"2px solid "+(nl.emoji===e?C.ac:C.br),borderRadius:10,cursor:"pointer",color:nl.emoji===e?"#fff":"inherit"}}>{e}</button>)}
                  </div>
                  <button onClick={()=>setSellStep(2)} style={btnS(true)}>Continue</button>
                </div>
              )}
              {nl.photoMode==="ai"&&(
                <div>
                  <div style={{background:C.sf,border:"2px dashed "+C.br,borderRadius:16,padding:28,textAlign:"center",marginBottom:14}}>
                    {nl.aiProcessing
                      ?<div><div style={{fontSize:48,marginBottom:10}}>🤖</div><div style={{fontWeight:700,marginBottom:4}}>AI styling...</div><div className="spin" style={{margin:"0 auto"}}/></div>
                      :nl.aiDone
                        ?<div><div style={{fontSize:80,marginBottom:8}}>{nl.emoji}</div><div style={{fontWeight:700,color:C.gr}}>AI photo ready!</div></div>
                        :<div><div style={{fontSize:48,marginBottom:8}}>👚</div><div style={{fontWeight:700,marginBottom:4}}>Upload flat-lay photo</div><button onClick={handleAI} style={{background:C.ac,color:C.at,border:"none",borderRadius:10,padding:"10px 24px",fontWeight:700,cursor:"pointer",marginTop:12}}>Upload + AI Style (R5)</button></div>
                    }
                  </div>
                  {nl.aiDone&&<button onClick={()=>setSellStep(2)} style={btnS(true)}>Continue</button>}
                  {!nl.aiDone&&!nl.aiProcessing&&<button onClick={()=>setNl(l=>({...l,photoMode:null}))} style={{...btnS(false),marginTop:8}}>Back</button>}
                </div>
              )}
            </div>
          )}
          {sellStep===2&&(
            <div>
              <div style={{fontFamily:"DM Serif Display,serif",fontSize:22,marginBottom:18}}>Item details</div>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:4}}>Title</div>
                <input value={nl.title} onChange={e=>setNl(l=>({...l,title:e.target.value}))} placeholder="e.g. Nike Air Max — White" style={inp}/>
              </div>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:4}}>Size</div>
                <input value={nl.size} onChange={e=>setNl(l=>({...l,size:e.target.value}))} placeholder="e.g. M, UK 8, 32x32" style={inp}/>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                <div>
                  <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:4}}>Category</div>
                  <select value={nl.category} onChange={e=>setNl(l=>({...l,category:e.target.value}))} style={inp}>
                    {CATEGORIES.filter(c=>c!=="All").map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:4}}>Condition</div>
                  <select value={nl.condition} onChange={e=>setNl(l=>({...l,condition:e.target.value}))} style={inp}>
                    {CONDITIONS.map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div style={{marginBottom:18}}>
                <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:4}}>Description — be honest</div>
                <textarea value={nl.desc} onChange={e=>setNl(l=>({...l,desc:e.target.value}))} placeholder="Describe honestly. Mention any flaws." rows={4} style={{...inp,resize:"none"}}/>
              </div>
              <button onClick={()=>setSellStep(3)} style={btnS(ok2)} disabled={!ok2}>Continue</button>
            </div>
          )}
          {sellStep===3&&(
            <div>
              <div style={{fontFamily:"DM Serif Display,serif",fontSize:22,marginBottom:6}}>Set your prices</div>
              <div style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:12,padding:"10px 14px",marginBottom:16,fontSize:13,color:"#166534"}}>Feed shows item price only. Shipping appears at checkout.</div>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:4}}>Item price ({sym})</div>
                <input type="number" value={nl.price} onChange={e=>setNl(l=>({...l,price:e.target.value}))} placeholder="e.g. 250" style={{...inp,fontSize:20,fontWeight:700}}/>
              </div>
              <div style={{marginBottom:16}}>
                <div style={{fontSize:12,color:C.mu,fontWeight:600,marginBottom:4}}>Shipping fee ({sym})</div>
                <input type="number" value={nl.shipping} onChange={e=>setNl(l=>({...l,shipping:e.target.value}))} placeholder="e.g. 45" style={{...inp,fontSize:20,fontWeight:700}}/>
                <div style={{fontSize:12,color:C.mu,marginTop:4}}>ZA: Pudo R35-45 · Courier Guy R55-75</div>
              </div>
              {nl.price&&nl.shipping&&(
                <div style={{background:C.sf,borderRadius:12,padding:"12px 14px",marginBottom:14}}>
                  <div style={{fontSize:13,marginBottom:4}}>Feed shows: <strong>{sym}{nl.price}</strong></div>
                  <div style={{fontSize:13,color:C.mu}}>You receive: {sym}{Math.round(Number(nl.price)*0.92)} (after 8% commission)</div>
                </div>
              )}
              <button onClick={()=>setSellStep(4)} style={btnS(ok3)} disabled={!ok3}>Continue</button>
            </div>
          )}
          {sellStep===4&&(
            <div>
              <div style={{fontFamily:"DM Serif Display,serif",fontSize:22,marginBottom:16}}>Ready to publish?</div>
              <div style={{background:C.sf,borderRadius:16,overflow:"hidden",marginBottom:16}}>
                <div style={{background:C.br,aspectRatio:"4/3",display:"flex",alignItems:"center",justifyContent:"center",fontSize:88,overflow:"hidden"}}>
                  {nl.uploadedImg?<img src={nl.uploadedImg} alt="preview" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span>{nl.emoji}</span>}
                </div>
                <div style={{padding:16}}>
                  <div style={{fontWeight:700,fontSize:16,marginBottom:2}}>{nl.title||"Untitled"}</div>
                  <div style={{fontSize:13,color:C.mu,marginBottom:6}}>Size {nl.size} · {nl.category} · {nl.condition}</div>
                  <div style={{fontSize:20,fontWeight:800}}>{sym}{nl.price} <span style={{fontSize:13,fontWeight:400,color:C.mu}}>+{sym}{nl.shipping} shipping</span></div>
                </div>
              </div>
              <div style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:12,padding:"10px 14px",marginBottom:16,fontSize:13,color:"#166534"}}>Goes live immediately · 24h story · 8% commission on sale</div>
              <button onClick={submitListing} style={{...btnS(true),fontSize:16,padding:16,marginBottom:10}}>Publish Listing</button>
              <button onClick={()=>setSellStep(3)} style={{width:"100%",background:"none",color:C.mu,border:"1px solid "+C.br,borderRadius:14,padding:12,fontWeight:600,fontSize:14,cursor:"pointer"}}>Edit</button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const SearchView = ()=>{
    const res=listings.filter(l=>!l.sold&&l.country===(country||"ZA")&&(filterCat==="All"||l.category===filterCat)&&(searchQ?l.title.toLowerCase().includes(searchQ.toLowerCase()):true));
    return (
      <div style={{flex:1,overflowY:"auto"}}>
        <div style={{padding:"12px 14px",borderBottom:"1px solid "+C.br}}>
          <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder="Search items, brands, sizes..." style={{...inp,borderRadius:24}}/>
        </div>
        <div style={{display:"flex",gap:8,padding:"10px 14px",overflowX:"auto",borderBottom:"1px solid "+C.br}}>
          {CATEGORIES.map(c=><button key={c} onClick={()=>setFilterCat(c)} style={{flexShrink:0,background:filterCat===c?C.ac:C.sf,color:filterCat===c?C.at:C.mu,border:"1px solid "+(filterCat===c?C.ac:C.br),borderRadius:20,padding:"6px 14px",fontSize:13,cursor:"pointer"}}>{c}</button>)}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:1,background:C.br}}>
          {res.map(item=>{
            const seller=getSeller(item.sellerId);
            return (
              <div key={item.id} onClick={()=>setFocusItem(item)} style={{background:C.bg,cursor:"pointer"}}>
                <div style={{background:C.sf,aspectRatio:"1",display:"flex",alignItems:"center",justifyContent:"center",fontSize:56,position:"relative",overflow:"hidden"}}>
                  {item.img?<img src={item.img} alt={item.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span>{item.emoji}</span>}
                  <div style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,0.72)",color:"#fff",borderRadius:12,padding:"2px 8px",fontSize:12,fontWeight:700}}>{sym}{item.price}</div>
                </div>
                <div style={{padding:"10px 12px 14px"}}>
                  <div style={{fontWeight:600,fontSize:13,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.title}</div>
                  <div style={{fontSize:12,color:C.mu}}>Size {item.size} · @{seller?.handle?.split(".")[0]}</div>
                  <div style={{fontSize:11,color:COND_COLOR[item.condition],marginTop:2,fontWeight:600}}>{item.condition}</div>
                </div>
              </div>
            );
          })}
        </div>
        {res.length===0&&<div style={{textAlign:"center",padding:60,color:C.mu}}>🔍 No results</div>}
      </div>
    );
  };

  const InboxView = ()=>{
    if(activeChat) {
      const msg=inbox.find(m=>m.id===activeChat);
      const sender=getSeller(msg.from);
      const msgs=chatMsgs[activeChat]||[];
      return (
        <div style={{flex:1,display:"flex",flexDirection:"column"}}>
          <div style={{height:56,borderBottom:"1px solid "+C.br,display:"flex",alignItems:"center",padding:"0 16px",gap:12,flexShrink:0}}>
            <button onClick={()=>setActiveChat(null)} style={{background:"none",border:"none",fontSize:20,cursor:"pointer"}}>←</button>
            <div style={{fontSize:26}}>{sender?.avatar}</div>
            <div>
              <div style={{fontWeight:600,fontSize:14}}>{sender?.name}</div>
              <div style={{fontSize:12,color:C.mu}}>re: {msg.item}</div>
            </div>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:16,display:"flex",flexDirection:"column",gap:8}}>
            {msgs.map((m,i)=>(
              <div key={i} style={{display:"flex",justifyContent:m.from==="me"?"flex-end":"flex-start"}}>
                <div style={{background:m.from==="me"?C.ac:C.sf,color:m.from==="me"?C.at:C.tx,borderRadius:18,padding:"10px 14px",maxWidth:"75%",fontSize:14,lineHeight:1.5}}>{m.text}</div>
              </div>
            ))}
          </div>
          <div style={{padding:"12px 16px",borderTop:"1px solid "+C.br,display:"flex",gap:8,flexShrink:0}}>
            <input value={reply} onChange={e=>setReply(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&reply.trim()){setChatMsgs(p=>({...p,[activeChat]:[...(p[activeChat]||[]),{from:"me",text:reply.trim()}]}));setReply("");}}} placeholder="Type a message..." style={{...inp,borderRadius:24,flex:1}}/>
            <button onClick={()=>{if(reply.trim()){setChatMsgs(p=>({...p,[activeChat]:[...(p[activeChat]||[]),{from:"me",text:reply.trim()}]}));setReply("");}}} style={{background:C.ac,color:C.at,border:"none",borderRadius:"50%",width:42,height:42,fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>↑</button>
          </div>
        </div>
      );
    }
    return (
      <div style={{flex:1,overflowY:"auto"}}>
        {inbox.map(msg=>{
          const sender=getSeller(msg.from);
          return (
            <div key={msg.id} onClick={()=>setActiveChat(msg.id)} style={{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",borderBottom:"1px solid "+C.br,background:msg.unread?"#fafafa":C.bg,cursor:"pointer"}}>
              <div style={{position:"relative"}}>
                <div style={{fontSize:34}}>{sender?.avatar}</div>
                {msg.unread&&<div style={{position:"absolute",top:0,right:0,width:10,height:10,background:C.ac,borderRadius:"50%",border:"2px solid "+C.bg}}/>}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                  <span style={{fontWeight:msg.unread?700:500,fontSize:14}}>{sender?.name}</span>
                  <span style={{fontSize:11,color:C.fa}}>{msg.time}</span>
                </div>
                <div style={{fontSize:13,color:C.mu,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{msg.text}</div>
                <div style={{fontSize:11,color:C.fa,marginTop:2}}>re: {msg.item}</div>
              </div>
              <span style={{color:C.fa,fontSize:18}}>›</span>
            </div>
          );
        })}
      </div>
    );
  };

  const MyProfileView = ()=>{
    const myL=listings.filter(l=>l.sellerId===cur.id);
    const myS=listings.filter(l=>saved.includes(l.id));
    const [ptab,setPtab]=useState("listings");
    const sc=scoreOf(cur);
    return (
      <div style={{flex:1,overflowY:"auto"}}>
        <div style={{padding:"20px 20px 16px",textAlign:"center",borderBottom:"1px solid "+C.br}}>
          <div style={{fontSize:54,marginBottom:8}}>{cur.avatar}</div>
          <div style={{fontFamily:"DM Serif Display,serif",fontSize:22,marginBottom:2}}>{cur.name}</div>
          <div style={{color:C.mu,fontSize:13,marginBottom:14}}>@{cur.handle}</div>
          <div style={{background:C.ac,color:C.at,borderRadius:14,padding:"10px 18px",display:"inline-flex",alignItems:"center",gap:12,marginBottom:16}}>
            <div><div style={{fontSize:24,fontWeight:800}}>{sc}</div><div style={{fontSize:10,opacity:0.6}}>Threads Score</div></div>
            <div style={{width:1,height:28,background:"rgba(255,255,255,0.15)"}}/>
            <div style={{fontSize:11,textAlign:"left",lineHeight:1.9,opacity:0.85}}>★ {cur.rating}<br/>✓ {cur.accuracy}% accurate<br/>💬 {cur.reviews} reviews</div>
          </div>
          <div style={{display:"flex",justifyContent:"center",gap:28}}>
            {[["Followers",cur.followers],["Sales",cur.sales],["Earned",sym+(cur.sales*310)]].map(([l,v])=>(
              <div key={l} style={{textAlign:"center"}}><div style={{fontWeight:700,fontSize:19}}>{v}</div><div style={{fontSize:12,color:C.mu}}>{l}</div></div>
            ))}
          </div>
        </div>
        <div style={{display:"flex",borderBottom:"1px solid "+C.br}}>
          {[["listings","Listings"],["saved","Saved"]].map(([key,label])=>(
            <button key={key} onClick={()=>setPtab(key)} style={{flex:1,background:"none",border:"none",borderBottom:"2px solid "+(ptab===key?C.ac:"transparent"),padding:"12px 0",fontWeight:ptab===key?700:400,color:ptab===key?C.tx:C.mu,cursor:"pointer",fontSize:13}}>{label}</button>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:2,padding:2}}>
          {(ptab==="listings"?myL:myS).map(item=>(
            <div key={item.id} onClick={()=>setFocusItem(item)} style={{aspectRatio:"1",background:C.sf,display:"flex",alignItems:"center",justifyContent:"center",fontSize:38,cursor:"pointer",position:"relative",borderRadius:4,overflow:"hidden"}}>
              {item.img?<img src={item.img} alt={item.title} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span>{item.emoji}</span>}
              {item.sold&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontSize:9,fontWeight:800}}>SOLD</span></div>}
              <div style={{position:"absolute",bottom:4,right:4,background:"rgba(0,0,0,0.65)",color:"#fff",borderRadius:8,padding:"1px 5px",fontSize:10,fontWeight:700}}>{sym}{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const DonateView = ()=>{
    const [donated,setDonated]=useState({});
    const [dm,setDm]=useState(null);
    const [amount,setAmount]=useState("");
    const [done,setDone]=useState(false);
    const submit=()=>{if(!amount)return;setDonated(d=>({...d,[dm.id]:true}));setDone(true);showToast("Thank you! "+sym+amount+" donated.");};
    return (
      <div style={{flex:1,overflowY:"auto"}}>
        <div style={{padding:"18px 18px 14px",borderBottom:"1px solid "+C.br}}>
          <div style={{fontFamily:"DM Serif Display,serif",fontSize:24,marginBottom:4}}>Threads Foundation</div>
          <div style={{fontSize:14,color:C.mu,lineHeight:1.6}}>2% of every sale goes here. Help dress those who need it most.</div>
        </div>
        <div style={{padding:"14px 16px 0"}}>
          <div style={{background:"linear-gradient(135deg,#0a0a0a,#333)",borderRadius:16,padding:20,color:"#fff",marginBottom:16}}>
            <div style={{fontSize:11,opacity:0.55,marginBottom:4,textTransform:"uppercase",letterSpacing:1}}>Total raised this month</div>
            <div style={{fontFamily:"DM Serif Display,serif",fontSize:36}}>{sym}24,420</div>
            <div style={{fontSize:13,opacity:0.65,marginTop:5}}>394 sales · 127 donors · Garden Route</div>
          </div>
          {DONATE_CAUSES.map(cause=>{
            const pct=Math.round((cause.raised/cause.goal)*100);
            return (
              <div key={cause.id} style={{background:C.sf,borderRadius:16,padding:18,marginBottom:14}}>
                <div style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:12}}>
                  <div style={{fontSize:40}}>{cause.emoji}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:15,marginBottom:3}}>{cause.title}</div>
                    <div style={{fontSize:13,color:C.mu,lineHeight:1.5}}>{cause.desc}</div>
                  </div>
                </div>
                <div style={{marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:C.mu,marginBottom:4}}>
                    <span>{sym}{cause.raised.toLocaleString()} raised</span><span>{pct}%</span>
                  </div>
                  <div style={{height:6,background:C.br,borderRadius:3}}>
                    <div style={{height:"100%",borderRadius:3,background:C.ac,width:pct+"%"}}/>
                  </div>
                  <div style={{fontSize:12,color:C.mu,marginTop:4}}>{cause.donors} donors</div>
                </div>
                <button onClick={()=>{setDm(cause);setDone(false);setAmount("");}} disabled={donated[cause.id]} style={{width:"100%",background:donated[cause.id]?C.sf:C.ac,color:donated[cause.id]?C.mu:C.at,border:"1px solid "+(donated[cause.id]?C.br:C.ac),borderRadius:12,padding:"10px 0",fontWeight:700,fontSize:14,cursor:donated[cause.id]?"not-allowed":"pointer"}}>
                  {donated[cause.id]?"Donated — Thank you!":"Donate to this cause"}
                </button>
              </div>
            );
          })}
        </div>
        {dm&&(
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:400,display:"flex",alignItems:"flex-end",maxWidth:430,margin:"0 auto"}} onClick={()=>setDm(null)}>
            <div style={{background:C.bg,borderRadius:"24px 24px 0 0",padding:"24px 22px 40px",width:"100%",animation:"slideUp 0.3s ease"}} onClick={e=>e.stopPropagation()}>
              <div style={{width:40,height:4,background:C.br,borderRadius:2,margin:"0 auto 18px"}}/>
              {done
                ?<div style={{textAlign:"center",padding:"20px 0"}}>
                  <div style={{fontSize:56,marginBottom:12}}>🙏</div>
                  <div style={{fontFamily:"DM Serif Display,serif",fontSize:22,marginBottom:8}}>Thank you!</div>
                  <button onClick={()=>setDm(null)} style={{marginTop:20,background:C.ac,color:C.at,border:"none",borderRadius:14,padding:"12px 32px",fontWeight:700,cursor:"pointer"}}>Done</button>
                </div>
                :<div>
                  <div style={{fontFamily:"DM Serif Display,serif",fontSize:20,marginBottom:16}}>{dm.emoji} {dm.title}</div>
                  <div style={{display:"flex",gap:10,marginBottom:12}}>
                    {["20","50","100","200"].map(a=><button key={a} onClick={()=>setAmount(a)} style={{flex:1,background:amount===a?C.ac:C.sf,color:amount===a?C.at:C.tx,border:"1px solid "+(amount===a?C.ac:C.br),borderRadius:10,padding:"10px 0",fontWeight:700,fontSize:15,cursor:"pointer"}}>{sym}{a}</button>)}
                  </div>
                  <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} placeholder={"Custom ("+sym+")"} style={{...inp,marginBottom:12}}/>
                  <button onClick={submit} style={btnS(!!amount)}>Donate {amount?sym+amount:""}</button>
                </div>
              }
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={shell}>
      <style>{css}</style>
      {toast&&<div style={{position:"absolute",top:C.hh+8,left:"50%",transform:"translateX(-50%)",background:C.ac,color:C.at,borderRadius:20,padding:"8px 20px",fontSize:13,fontWeight:600,zIndex:500,whiteSpace:"nowrap",animation:"fadeIn 0.2s ease"}}>{toast}</div>}
      <StoryViewer/>
      {focusItem&&<ItemDetail/>}
      {focusSeller&&!focusItem&&<SellerProfile seller={focusSeller} onBack={()=>setFocusSeller(null)}/>}
      <OrderModal/>
      {tab==="feed"&&(
        <div style={{height:C.hh,borderBottom:"1px solid "+C.br,display:"flex",alignItems:"center",padding:"0 18px",justifyContent:"space-between",flexShrink:0,background:C.bg}}>
          <span style={{fontFamily:"DM Serif Display,serif",fontSize:28,letterSpacing:"-0.5px"}}>Threads</span>
          <div style={{display:"flex",gap:16}}>
            <span style={{fontSize:20,cursor:"pointer"}}>🔔</span>
            <span style={{fontSize:20,cursor:"pointer"}}>✉️</span>
          </div>
        </div>
      )}
      {tab==="search"&&<Hdr title="Explore"/>}
      {tab==="sell"&&<Hdr title="New Listing" right={sellStep>1&&<button onClick={()=>setSellStep(s=>s-1)} style={{background:"none",border:"none",color:C.mu,fontSize:14,cursor:"pointer"}}>← Back</button>}/>}
      {tab==="inbox"&&<Hdr title="Inbox"/>}
      {tab==="profile"&&<Hdr title="My Profile"/>}
      {tab==="donate"&&<Hdr title="Foundation" back={()=>setTab("profile")}/>}
      {tab==="feed"&&(
        <div style={{flex:1,overflowY:"auto"}}>
          <StoriesBar/>
          <div style={{display:"flex",gap:8,padding:"10px 14px",overflowX:"auto",borderBottom:"1px solid "+C.br}}>
            {CATEGORIES.map(c=><button key={c} onClick={()=>setFilterCat(c)} style={{flexShrink:0,background:filterCat===c?C.ac:C.sf,color:filterCat===c?C.at:C.mu,border:"1px solid "+(filterCat===c?C.ac:C.br),borderRadius:20,padding:"6px 14px",fontSize:13,cursor:"pointer"}}>{c}</button>)}
          </div>
          {feedItems.map(item=><FeedCard key={item.id} item={item}/>)}
        </div>
      )}
      {tab==="search"&&<SearchView/>}
      {tab==="sell"&&<SellView/>}
      {tab==="inbox"&&<InboxView/>}
      {tab==="profile"&&<MyProfileView/>}
      {tab==="donate"&&<DonateView/>}
      <div style={{height:C.th,borderTop:"1px solid "+C.br,display:"flex",background:C.bg,flexShrink:0}}>
        {[["feed","🏠","Home"],["search","🔍","Explore"],["sell","＋",""],["inbox","💬","Inbox"],["profile","👤","Me"]].map(([key,icon,label])=>(
          <button key={key} onClick={()=>{setTab(key);if(key==="sell")setSellStep(1);}} style={{flex:1,background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,position:"relative"}}>
            {key==="sell"
              ?<div style={{width:44,height:44,background:C.ac,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",color:C.at,fontSize:24}}>＋</div>
              :<>
                <span style={{fontSize:20,filter:tab===key?"none":"grayscale(100%)",opacity:tab===key?1:0.45}}>{icon}</span>
                <span style={{fontSize:10,color:tab===key?C.tx:C.fa,fontWeight:tab===key?700:400}}>{label}</span>
                {key==="inbox"&&inbox.filter(m=>m.unread).length>0&&<div style={{position:"absolute",top:6,right:"calc(50% - 18px)",background:C.re,color:"#fff",borderRadius:"50%",width:16,height:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700}}>{inbox.filter(m=>m.unread).length}</div>}
              </>
            }
          </button>
        ))}
      </div>
    </div>
  );
}
