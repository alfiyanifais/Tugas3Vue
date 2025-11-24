// simple service to load local JSON
const ApiService = {
  load(url){
    return fetch(url).then(r=>{
      if(!r.ok) throw new Error('Gagal load '+url);
      return r.json();
    });
  }
};
