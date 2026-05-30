import sys
c = open('App.js').read()
old = 'const InboxView=()=>React.createElement("div",{style:{flex:1,overflowY:"auto"}},'
new_ = '''const InboxView=()=>{
  const[ac,setAc]=React.useState(null);
  const[rp,setRp]=React.useState("");
  const[cm,setCm]=React.useState({
    1:[{f:"s1",t:"Hey, still available?"},{f:"me",t:"Yes it is"}],
    2:[{f:"s3",t:"Is size S there"}],
    3:[{f:"s4",t:"Thanks for purchase"},{f:"me",t:"Thanks for buying"}]
  });
  if(ac){
    const msg=inbox.find(m=>m.id===ac);
    const sndr=getSeller(msg.from);
    const msgs=cm[ac]||[];
    return React.createElement("div",{style:{flex:1,display:"flex",flexDirection:"column"}},
      React.createElement("div",{style:{height:56,borderBottom:"1px solid "+C.br,display:"flex",alignItems:"center",padding:"0 16px",gap:12}},
        React.createElement("button",{onClick:()=>setAc(null),style:{background:"none",border:"none",fontSize:20,cursor:"pointer"}},"Back"),
        React.createElement("div",{style:{fontSize:26}},sndr&&sndr.avatar),
        React.createElement("div",null,
          React.createElement("div",{style:{fontWeight:600}},sndr&&sndr.name),
          React.createElement("div",{style:{fontSize:12,color:C.mu}},msg.item)
        )
      ),
      React.createElement("div",{style:{flex:1,overflowY:"auto",padding:16,display:"flex",flexDirection:"column",gap:8}},
        msgs.map((m,i)=>React.createElement("div",{key:i,style:{display:"flex",justifyContent:m.f==="me"?"flex-end":"flex-start"}},
          React.createElement("div",{style:{background:m.f==="me"?C.ac:C.sf,color:m.f==="me"?C.at:C.tx,borderRadius:18,padding:"10px 14px",maxWidth:"75%",fontSize:14}},m.t)
        ))
      ),
      React.createElement("div",{style:{padding:"12px 16px",borderTop:"1px solid "+C.br,display:"flex",gap:8}},
        React.createElement("input",{value:rp,onChange:e=>setRp(e.target.value),onKeyDown:e=>{if(e.key==="Enter"&&rp.trim()){setCm(p=>({...p,[ac]:[...(p[ac]||[]),{f:"me",t:rp.trim()}]}));setRp("");}},placeholder:"Type a message",style:{...inp,borderRadius:24,flex:1}}),
        React.createElement("button",{onClick:()=>{if(rp.trim()){setCm(p=>({...p,[ac]:[...(p[ac]||[]),{f:"me",t:rp.trim()}]}));setRp("");}},style:{background:C.ac,color:C.at,border:"none",borderRadius:"50%",width:40,height:40,cursor:"pointer"}},"Send")
      )
    );
  }
  return React.createElement("div",{style:{flex:1,overflowY:"auto"}},'''

if old in c:
    c = c.replace(old, new_, 1)
    open('App.js','w').write(c)
    print("Inbox fixed!")
else:
    print("Text not found - checking...")
    idx = c.find('const InboxView')
    print("InboxView at index:", idx)
    print("Context:", c[idx:idx+100])
