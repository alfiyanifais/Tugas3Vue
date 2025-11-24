Vue.component('do-tracking',{
  template:'#tpl-tracking',
  props:['dataSource'],
  data(){ return { list:{}, q:'', form:{nim:'',nama:'',ekspedisi:'',paket:'',tanggalKirim:''}, paket:[], pengirimanList:[], selectedPaket:null, progressText:{} } },
  created(){
    this.dataSource.then(d=>{
      this.paket = d.paket || [];
      this.pengirimanList = d.pengirimanList || [];
      const t = d.tracking || [];
      const map = {};
      t.forEach(o=>{
        for(const k in o) map[k]=o[k];
      });
      this.list = map;
    }).catch(e=>{ console.error(e); alert('Gagal load tracking') });
  },
  methods:{
    search(){
      const q = (this.q||'').trim();
      if(!q){ alert('Masukkan nomor DO atau NIM'); return; }
      const byId = Object.keys(this.list).filter(k=>k.toLowerCase().includes(q.toLowerCase()));
      const byNim = Object.keys(this.list).filter(k=>this.list[k].nim && this.list[k].nim.includes(q));
      const keys = Array.from(new Set([...byId,...byNim]));
      const newmap = {};
      keys.forEach(k=> newmap[k]=this.list[k]);
      this.list = newmap;
    },
    clearSearch(){ this.q=''; /* reload from data source */ this.created(); },
    onPaketChange(){ this.selectedPaket = this.paket.find(p=>p.kode===this.form.paket) || null; if(this.selectedPaket) this.form.total = this.selectedPaket.harga; },
    formatDate(d){ if(!d) return ''; const dt = new Date(d); return dt.toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'}); },
    formatCurrency(v){ return 'Rp '+(v||0).toLocaleString('id-ID') },
    addDO(){
      const year = new Date().getFullYear();
      const seq = Object.keys(this.list).length + 1;
      const id = `DO${year}-${String(seq).padStart(4,'0')}`;
      if(!this.form.nim || !this.form.nama || !this.form.paket){ alert('Lengkapi semua field'); return; }
      const paketObj = this.paket.find(p=>p.kode===this.form.paket);
      const total = paketObj ? paketObj.harga : 0;
      this.list[id] = {
        nim:this.form.nim, nama:this.form.nama, status:'Dalam Perjalanan',
        ekspedisi:this.form.ekspedisi || '', tanggalKirim:this.form.tanggalKirim || new Date().toISOString().slice(0,10),
        paket:this.form.paket, total: total, perjalanan: []
      };
      this.form = {nim:'',nama:'',ekspedisi:'',paket:'',tanggalKirim:''};
    },
    addProgress(id){
      const text = (this.progressText[id]||'').trim();
      if(!text) return alert('Isi keterangan progress');
      const now = new Date().toISOString().slice(0,19).replace('T',' ');
      this.list[id].perjalanan.push({waktu: now, keterangan: text});
      this.progressText[id] = '';
    }
  }
});
