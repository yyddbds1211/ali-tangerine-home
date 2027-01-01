// This fallback is used only when the browser cannot stream Brotli itself.
// Feed the engine to WebAssembly.compileStreaming in small contiguous buffers.
export async function openReader(){
 const br=await import('./brotli_dec_wasm.js');
 await br.default();
 const decoder=new br.DecompressStream();
 const code=br.BrotliStreamResultCode;
 let complete=false,closed=false;
 function close(){
  if(!closed){decoder.free();closed=true}
 }
 function step(chunk,push){
  if(complete)throw Error('Unexpected trailing engine data');
  let input=0,state;
  do {
   const result=decoder.decompress(chunk.subarray(input),262144);
   const bytes=result.buf;
   input+=result.input_offset;
   state=result.code;
   result.free();
   if(bytes.length)push(bytes);
   if(state===code.ResultSuccess)complete=true;
   else if(state!==code.NeedsMoreInput&&state!==code.NeedsMoreOutput)throw Error('Invalid stream');
  } while(state===code.NeedsMoreOutput);
  if(input!==chunk.length)throw Error('Incomplete stream');
 }
 return {step,close,done:()=>complete};
}
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope){
 let reader;
 self.onmessage=async event=>{
  try{
   if(event.data==='init'){
    reader=await openReader();
    self.postMessage({ready:true});
   }else{
    reader.step(event.data,b=>self.postMessage(b,[b.buffer]));
    self.postMessage({next:true,complete:reader.done()});
    if(reader.done())reader.close();
   }
  }catch(err){self.postMessage({error:String(err)})}
 };
}
