// Root Vue instance
// NOTE: using the uploaded JSON path as provided in the environment.
const dataUrl = 'data/dataBahanAjar.json'; // <-- when running locally with Live Server, change to 'data/dataBahanAjar.json'
const dataPromise = ApiService.load(dataUrl);

new Vue({
  el:'#app',
  data(){
    return {
      tab:'stok',
      dataSource: dataPromise,
      paket: [],
      pengirimanList: []
    }
  },
  created(){
    dataPromise.then(d=>{
      this.paket = d.paket || [];
      this.pengirimanList = d.pengirimanList || [];
    }).catch(e=>console.error('Gagal load root data', e));
  }
});
