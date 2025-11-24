Vue.component('ba-stock-table',{
  template: '#tpl-stock',
  props:['dataSource'],
  data(){ return {
    stok: [],
    upbjjList: [],
    kategoriList: [],
    filters: {upbjj:'', kategori:'', special:''},
    sortBy: 'judul',
    form: {},
    showConfirm:false,
    toDelete:null
  }},
  created(){
    // load data once
    this.dataSource.then(d=>{
      this.stok = (d.stok || []).slice();
      this.upbjjList = d.upbjjList || [];
      this.kategoriList = d.kategoriList || [];
    }).catch(e=>{ console.error('Gagal load data', e); alert('Gagal load data (cek console)') });
  },
  computed:{
    filtered(){
      let arr = this.stok.slice();
      if(this.filters.upbjj) arr = arr.filter(x=>x.upbjj===this.filters.upbjj);
      if(this.filters.kategori) arr = arr.filter(x=>x.kategori===this.filters.kategori);
      if(this.filters.special==='below') arr = arr.filter(x=>x.qty < x.safety);
      if(this.filters.special==='zero') arr = arr.filter(x=>x.qty===0);
      return arr;
    },
    filteredSorted(){
      let arr = this.filtered.slice();
      arr.sort((a,b)=>{
        if(this.sortBy==='judul') return a.judul.localeCompare(b.judul);
        if(this.sortBy==='qty') return b.qty - a.qty;
        if(this.sortBy==='harga') return b.harga - a.harga;
        return 0;
      });
      return arr;
    }
  },
  methods:{
    formatCurrency(v){ return 'Rp '+(v||0).toLocaleString('id-ID') },
    formatQty(v){ return (v||0)+' buah' },
    resetFilters(){ this.filters = {upbjj:'',kategori:'',special:''} },
    onUpbjjChange(){ if(!this.filters.upbjj) this.filters.kategori=''; },
    clearForm(){ this.form={}; },
    save(){
      // basic validation
      if(!this.form.kode || !this.form.judul) { alert('Kode dan judul wajib'); return; }
      const idx = this.stok.findIndex(x=>x.kode===this.form.kode);
      if(idx===-1){
        this.stok.push(Object.assign({},this.form));
      } else {
        const indexAll = this.stok.findIndex(x=>x.kode===this.form.kode);
        if(indexAll>-1) Vue.set(this.stok, indexAll, Object.assign({}, this.form));
      }
      this.form={};
    },
    editFromGlobal(kode){
      const obj = this.stok.find(x=>x.kode===kode);
      if(obj) this.form = Object.assign({}, obj);
      // scroll to form (optional)
      window.scrollTo(0,0);
    },
    confirmDelete(kode){
      this.toDelete = this.stok.find(x=>x.kode===kode);
      this.showConfirm = true;
    },
    doDelete(){
      const kode = this.toDelete.kode;
      const idx = this.stok.findIndex(x=>x.kode===kode);
      if(idx>-1) this.stok.splice(idx,1);
      this.showConfirm=false;
      this.toDelete=null;
    }
  },
  watch:{
    'filters.upbjj'(val){ console.log('filter upbjj berubah', val) },
    sortBy(val){ console.log('sort diubah ke', val) }
  }
});
