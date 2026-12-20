import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../services/api';
import type { Product, ReviewItem, WebsiteSettings } from '../types';
import { formatPaiseToINR } from '../utils/whatsapp';

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  newEnquiries: number;
  pendingOrders: number;
  confirmedOrders: number;
  deliveredOrders: number;
  paidRevenuePaise: number;
}

interface EnquiryRecord {
  _id: string;
  name: string;
  phone: string;
  enquiryType: string;
  preferredFragrance?: string;
  pinCode?: string;
  message: string;
  status: 'new' | 'contacted' | 'resolved' | 'archived';
  createdAt: string;
}

interface OrderRecord {
  _id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  totalPaise: number;
  status: string;
  paymentStatus: string;
  items: Array<{ productName: string; variantLabel: string; quantity: number }>;
  createdAt: string;
}

type AdminTab = 'overview' | 'products' | 'orders' | 'enquiries' | 'reviews' | 'settings';

export function AdminPage() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  // New Product Form State
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newImage, setNewImage] = useState('/assets/wordmark.svg');
  const [newSizeMl, setNewSizeMl] = useState(100);
  const [newPriceRupees, setNewPriceRupees] = useState('');
  const [newStock, setNewStock] = useState(0);

  // Manual Order Form State
  const [ordName, setOrdName] = useState('');
  const [ordPhone, setOrdPhone] = useState('');
  const emptyLine={key:'',qty:1,price:''};
  const [lines,setLines]=useState([emptyLine]);
  const [fee,setFee]=useState('0');
  const [busy,setBusy]=useState(false);
  const [edit,setEdit]=useState<Product|null>(null);
  const total=lines.reduce((sum,line)=>sum+Math.round(Number(line.price)*100)*line.qty,Math.round(Number(fee)*100));
  const updateLine=(idx:number,patch:Partial<typeof emptyLine>)=>setLines(old=>old.map((line,i)=>i===idx?{...line,...patch}:line));
  async function run(action:()=>Promise<void>){
    if(busy) return;
    setBusy(true);
    setActionMessage('');
    try{
      await action();
      await queryClient.invalidateQueries();
    }catch(e){setActionMessage(e instanceof Error?e.message:'Could not save changes')}
    finally{setBusy(false)}
  }

  const { data: meRes, isLoading: meLoading } = useQuery({
    queryKey: ['admin-me'],
    queryFn: () => apiFetch<{ success: boolean; data: AdminUser }>('/admin/me'),
    retry: false,
  });

  const admin = meRes?.data;

  const { data: dashRes } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => apiFetch<{ success: boolean; data: DashboardStats }>('/admin/dashboard'),
    enabled: Boolean(admin),
  });

  const { data: productsRes } = useQuery({
    queryKey: ['admin-products'],
    queryFn: () => apiFetch<{ success: boolean; data: Product[] }>('/admin/products'),
    enabled: Boolean(admin),
  });

  const { data: ordersRes } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => apiFetch<{ success: boolean; data: OrderRecord[] }>('/admin/orders'),
    enabled: Boolean(admin),
  });

  const { data: enquiriesRes } = useQuery({
    queryKey: ['admin-enquiries'],
    queryFn: () => apiFetch<{ success: boolean; data: EnquiryRecord[] }>('/admin/enquiries'),
    enabled: Boolean(admin),
  });

  const { data: reviewsRes } = useQuery({
    queryKey: ['admin-reviews'],
    queryFn: () => apiFetch<{ success: boolean; data: ReviewItem[] }>('/admin/reviews'),
    enabled: Boolean(admin),
  });

  const { data: settingsRes } = useQuery({
    queryKey: ['public-settings'],
    queryFn: () => apiFetch<{ success: boolean; data: WebsiteSettings }>('/settings'),
    enabled: Boolean(admin),
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      await apiFetch('/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      await queryClient.invalidateQueries({ queryKey: ['admin-me'] });
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const handleLogout = async () => {
    await apiFetch('/admin/logout', { method: 'POST' });
    queryClient.clear();
    window.location.reload();
  };

  const handleUploadImage = async (file: File) => {
    const fd = new FormData();
    fd.append('image', file);
    const res = await apiFetch<{ success: boolean; data: { url: string } }>('/admin/uploads', {
      method: 'POST',
      body: fd,
    });
    setNewImage(res.data.url);
    setActionMessage('Image uploaded successfully.');
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMessage('');
    const priceNum = Number(newPriceRupees);
    const pricePaise = newPriceRupees.trim() && !Number.isNaN(priceNum) ? Math.round(priceNum * 100) : null;

    await apiFetch('/admin/products', {
      method: 'POST',
      body: JSON.stringify({
        name: newName,
        slug: newSlug || newName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        shortDescription: newDesc,
        primaryImage: newImage,
        gallery: [newImage],
        variants: [
          {
            id: `var_${Date.now()}`,
            sizeMl: newSizeMl,
            label: pricePaise ? `${newSizeMl} ml` : `${newSizeMl} ml (Price on Request)`,
            sku: `DP-${Date.now().toString().slice(-4)}`,
            pricePaise,
            stock: newStock,
            isAvailable: true,
            verificationStatus: pricePaise ? 'verified' : 'provisional',
          },
        ],
        isPublished: true,
        isFeatured: false,
      }),
    });
    setNewName('');
    setNewSlug('');
    setNewDesc('');
    setNewPriceRupees('');setNewImage('/assets/wordmark.svg');
    setActionMessage('Product created.');
    await queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    await queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] });
  };

  const handleArchiveProduct = async (id: string) => {
    await apiFetch(`/admin/products/${id}`, { method: 'DELETE' });
    await queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    await queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] });
  };

  const handleCreateOrder = (e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const node=e.currentTarget;
    const form=new FormData(node);
    if(!confirm('Confirm order for '+formatPaiseToINR(total)+' and deduct stock?'))return;
    void run(async()=>{
      await apiFetch('/admin/orders',{method:'POST',body:JSON.stringify({
        customerName:ordName,customerPhone:ordPhone,shippingAddress:form.get('address'),
        pinCode:form.get('pin'),paymentStatus:form.get('payment'),notes:form.get('notes'),
        deliveryChargePaise:Math.round(Number(fee)*100),status:'Confirmed',
        items:lines.map(l=>{
          const [productId,variantId]=JSON.parse(l.key);
          return {productId,variantId,quantity:l.qty,overrideUnitPricePaise:Math.round(Number(l.price)*100)};
        })
      })});
      node.reset();setOrdName('');setOrdPhone('');setFee('0');setLines([emptyLine]);
      setActionMessage('Order recorded.');
    });
  };

  const handleUpdateOrderStatus = async (id: string, status: string) => {
    await apiFetch(`/admin/orders/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, restock:status==='Returned' && confirm('Return these units to stock?') }),
    });
    await queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
    await queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] });
  };

  const handleUpdateEnquiryStatus = async (id: string, status: string) => {
    await apiFetch(`/admin/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await queryClient.invalidateQueries({ queryKey: ['admin-enquiries'] });
    await queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] });
  };

  const handleToggleAxtrevaCredit = async (current: boolean) => {
    await apiFetch('/admin/settings', {
      method: 'PATCH',
      body: JSON.stringify({ showAxtrevaCredit: !current }),
    });
    await queryClient.invalidateQueries({ queryKey: ['public-settings'] });
  };

  if (meLoading) {
    return (
      <div className="bg-canvas text-ink min-h-screen pt-32 text-center text-sm text-subtle">
        Checking admin session...
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="bg-canvas text-ink min-h-screen pt-32 pb-20 px-4 flex items-center justify-center">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-panel border border-accent/30 p-8 space-y-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-accent">DADA PERFUME</p>
            <h1 className="font-display text-3xl mt-1">Admin Portal</h1>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-accent mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-canvas border border-accent/30 text-sm focus:outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-accent mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-canvas border border-accent/30 text-sm focus:outline-none focus:border-accent"
              />
            </div>
          </div>

          {loginError && <p className="text-xs text-red-400">{loginError}</p>}

          <button
            type="submit"
            className="w-full py-3 bg-accent hover:bg-highlight text-on-accent text-xs font-semibold uppercase tracking-[0.18em]"
          >
            Sign In
          </button>

          
        </form>
      </div>
    );
  }

  const stats = dashRes?.data;
  const products = productsRes?.data || [];
  const orders = ordersRes?.data || [];
  const enquiries = enquiriesRes?.data || [];
  const reviews = reviewsRes?.data || [];
  const settings = settingsRes?.data;

  return (
    <div className="bg-canvas text-ink min-h-screen pt-24 pb-20">
      <div className="container-luxury space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-accent/20 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-accent">DADA PERFUME ADMIN</p>
            <h1 className="font-display text-3xl md:text-4xl">Welcome, {admin.name}</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 border border-accent/35 text-xs uppercase tracking-wider hover:border-accent self-start"
          >
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-accent/15 pb-3">
          {(['overview', 'products', 'orders', 'enquiries', 'reviews', 'settings'] as AdminTab[]).map((tKey) => (
            <button
              key={tKey}
              type="button"
              onClick={() => setTab(tKey)}
              className={`px-4 py-2 text-xs uppercase tracking-wider ${
                tab === tKey ? 'bg-accent text-on-accent font-semibold' : 'text-ink/75 hover:text-accent'
              }`}
            >
              {tKey}
            </button>
          ))}
        </div>

        {actionMessage && (
          <div className="p-3 bg-panel border border-accent/40 text-xs text-highlight">
            {actionMessage}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === 'overview' && stats && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { label: 'Total Products', val: stats.totalProducts },
              { label: 'Active Products', val: stats.activeProducts },
              { label: 'Low Stock', val: stats.lowStockProducts },
              { label: 'Out of Stock', val: stats.outOfStockProducts },
              { label: 'New Enquiries', val: stats.newEnquiries },
              { label: 'Pending Orders', val: stats.pendingOrders },
              { label: 'Confirmed Orders', val: stats.confirmedOrders },
              { label: 'Delivered Orders', val: stats.deliveredOrders },
              { label: 'Paid Revenue', val: formatPaiseToINR(stats.paidRevenuePaise) || '₹0' },
            ].map((card) => (
              <div key={card.label} className="p-5 bg-panel border border-accent/20 space-y-1">
                <p className="text-[11px] uppercase tracking-wider text-subtle">{card.label}</p>
                <p className="font-display text-3xl text-highlight">{card.val}</p>
              </div>
            ))}
          </div>
        )}

        {/* PRODUCTS */}
        {tab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {edit ? <form key={edit._id} className="admin-edit lg:col-span-5" onSubmit={e=>{
              e.preventDefault();
              void run(async()=>{
                const changes={...edit,primaryImage:newImage,gallery:[newImage,...edit.gallery.filter(x=>x!==edit.primaryImage && x!==newImage)]};
                await apiFetch('/admin/products/'+edit._id,{method:'PATCH',body:JSON.stringify(changes)});
                setEdit(null);setNewImage('/assets/wordmark.svg');setActionMessage('Product updated.');
              });
            }}>
              <h2 className="text-2xl">Edit {edit.name}</h2>
              {(['name','shortDescription','shortDescriptionGu','shortDescriptionHi','detailedDescription','detailedDescriptionGu','detailedDescriptionHi','fragranceFamily','concentration'] as const).map(key=>
                <label key={key}>{key}<input value={edit[key]||''} onChange={e=>setEdit({...edit,[key]:e.target.value})}/></label>)}
              {(['occasion','topNotes','heartNotes','baseNotes'] as const).map(key=>
                <label key={key}>{key} (comma separated)<input defaultValue={edit[key].join(', ')} onBlur={e=>setEdit({...edit,[key]:e.target.value.split(',').map(x=>x.trim()).filter(Boolean)})}/></label>)}
              <label>Intensity<select value={edit.intensity} onChange={e=>setEdit({...edit,intensity:e.target.value as Product['intensity']})}>{['Light','Balanced','Strong'].map(x=><option key={x}>{x}</option>)}</select></label>
              <label><input type="checkbox" checked={edit.verificationStatus==='verified'} onChange={e=>setEdit({...edit,verificationStatus:e.target.checked?'verified':'provisional'})}/> Verified by owner</label>
              {(['notesConfirmed','isConceptImage','isFeatured','isPublished','isArchived'] as const).map(key=>
                <label key={key}><input type="checkbox" checked={edit[key]} onChange={e=>setEdit({...edit,[key]:e.target.checked})}/> {key}</label>)}
              <label>Replace image<input type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(file)void run(()=>handleUploadImage(file))}}/></label>
              {edit.variants.map((v,i)=>{
                const patch=(change:Partial<typeof v>)=>setEdit({...edit,variants:edit.variants.map((a,j)=>i===j?{...a,...change}:a)});
                return <fieldset className="border border-stone-600 p-3" key={v.id}>
                  <legend>{v.label||'Size pending'}</legend>
                  <label>Size in ml<input type="number" min="1" required value={v.label?v.sizeMl:''} onChange={e=>patch({sizeMl:+e.target.value,label:e.target.value+' ml'})}/></label>
                  <label>SKU<input required value={v.sku} onChange={e=>patch({sku:e.target.value})}/></label>
                  <label>Price ₹<input type="number" min="0.01" step=".01" value={v.pricePaise===null?'':v.pricePaise/100} onChange={e=>patch({pricePaise:e.target.value?Math.round(+e.target.value*100):null})}/></label>
                  <label>Stock<input type="number" min="0" placeholder="Unknown" value={v.stockKnown===false?'':v.stock} onChange={e=>patch({stock:+e.target.value,stockKnown:!!e.target.value})}/></label>
                  <label><input type="checkbox" checked={v.isAvailable} onChange={e=>patch({isAvailable:e.target.checked})}/> Available</label>
                  <label><input type="checkbox" checked={v.verificationStatus==='verified'} onChange={e=>patch({verificationStatus:e.target.checked?'verified':'provisional'})}/> Verified size and price</label>
                </fieldset>
              })}
              <button type="button" onClick={()=>setEdit({...edit,variants:[...edit.variants,{id:crypto.randomUUID(),sizeMl:1,sku:'',label:'',pricePaise:null,mrpPaise:null,stock:0,stockKnown:false,isAvailable:true,verificationStatus:'provisional'}]})}>Add size</button>
              <button disabled={busy}>Save product</button>
              <button type="button" onClick={()=>{setEdit(null);setNewImage('/assets/wordmark.svg')}}>Cancel</button>
            </form> : <form onSubmit={e=>{e.preventDefault();void run(()=>handleCreateProduct(e))}} className="lg:col-span-5 bg-panel border border-accent/25 p-6 space-y-4">
              <h2 className="font-display text-2xl">Add Fragrance</h2>
              <input
                required
                placeholder="Name (e.g. Royal Oud)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-3 py-2 bg-canvas border border-accent/30 text-sm"
              />
              <input
                placeholder="Slug (auto if blank)"
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                className="w-full px-3 py-2 bg-canvas border border-accent/30 text-sm"
              />
              <textarea
                required
                placeholder="Short description"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 bg-canvas border border-accent/30 text-sm"
              />
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="number"
                  value={newSizeMl}
                  onChange={(e) => setNewSizeMl(Number(e.target.value))}
                  placeholder="ml"
                  className="px-3 py-2 bg-canvas border border-accent/30 text-sm"
                />
                <input
                  type="number"
                  value={newPriceRupees}
                  onChange={(e) => setNewPriceRupees(e.target.value)}
                  placeholder="INR (optional)"
                  className="px-3 py-2 bg-canvas border border-accent/30 text-sm"
                />
                <input
                  type="number"
                  value={newStock}
                  onChange={(e) => setNewStock(Number(e.target.value))}
                  placeholder="Stock"
                  className="px-3 py-2 bg-canvas border border-accent/30 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-accent mb-1">Upload Image (or keep default)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files?.[0] && run(()=>handleUploadImage(e.target.files![0]))}
                  className="text-xs text-subtle"
                />
              </div>
              <button type="submit" className="w-full py-2.5 bg-accent text-on-accent text-xs font-semibold uppercase tracking-wider">
                Create Product
              </button>
            </form>}

            <div className="lg:col-span-7 space-y-3">
              {products.map((p) => (
                <div key={p._id} className="p-4 bg-panel border border-accent/20 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img src={p.primaryImage} alt={p.name} className="w-14 h-16 object-cover border border-accent/20" />
                    <div>
                      <p className="font-display text-xl">{p.name}</p>
                      <p className="text-xs text-subtle">
                        {p.isArchived ? 'Archived' : p.isPublished ? 'Published' : 'Draft'} · Stock:{' '}
                        {p.variants.some(v=>v.stockKnown===false)?'Unconfirmed':p.variants.reduce((s, v) => s + v.stock, 0)}
                      </p>
                    </div>
                  </div>
                  <button className="text-highlight" onClick={()=>{setEdit(structuredClone(p));setNewImage(p.primaryImage)}}>Edit</button>
                  {!p.isArchived && (
                    <button
                      type="button"
                      onClick={() => confirm('Archive '+p.name+'?') && run(()=>handleArchiveProduct(p._id))}
                      className="text-xs text-red-400 hover:underline"
                    >
                      Archive
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS */}
        {tab === 'orders' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form onSubmit={handleCreateOrder} className="admin-edit lg:col-span-4 bg-panel border border-accent/25 p-6 space-y-4">
              <h2 className="font-display text-2xl">Record WhatsApp Order</h2>
              <input
                required
                placeholder="Customer Name"
                value={ordName}
                onChange={(e) => setOrdName(e.target.value)}
                className="w-full px-3 py-2 bg-canvas border border-accent/30 text-sm"
              />
              <input
                required
                placeholder="Customer Phone"
                value={ordPhone}
                onChange={(e) => setOrdPhone(e.target.value)}
                className="w-full px-3 py-2 bg-canvas border border-accent/30 text-sm"
              />
              {lines.map((l,i)=><fieldset key={i} className="border border-stone-700 p-3">
                <legend>Item {i+1}</legend>
                <select required aria-label="Product and size" value={l.key} onChange={e=>{
                  const key=e.target.value;
                  const [id,vid]=JSON.parse(key);
                  const v=products.find(p=>p._id===id)?.variants.find(v=>v.id===vid);
                  updateLine(i,{key,price:v?.pricePaise?String(v.pricePaise/100):''});
                }}>
                  <option value="" disabled>Select perfume and size</option>
                  {products.filter(p=>p.isPublished&&!p.isArchived).flatMap(p=>p.variants.map(v=>
                    <option key={p._id+v.id} value={JSON.stringify([p._id,v.id])} disabled={!v.isAvailable || !v.stock || v.stockKnown===false}>
                      {p.name} {v.label} · {v.stockKnown===false?'Set stock first':v.stock+' in stock'}
                    </option>))}
                </select>
                <label>Quantity<input required type="number" min={1} value={l.qty} onChange={e=>updateLine(i,{qty:+e.target.value})}/></label>
                <label>Agreed unit price ₹<input required type="number" step=".01" min=".01" value={l.price} onChange={e=>updateLine(i,{price:e.target.value})}/></label>
                {lines.length>1 && <button type="button" onClick={()=>setLines(lines.filter((_,j)=>i!==j))}>Remove</button>}
              </fieldset>)}
              <button type="button" onClick={()=>setLines([...lines,emptyLine])}>Add another item</button>
              <label>Courier ₹<input type="number" min="0" step=".01" required value={fee} onChange={e=>setFee(e.target.value)}/></label>
              <label>Delivery address<input name="address"/></label>
              <label>PIN<input name="pin" pattern="[0-9]{6}"/></label>
              <label>Payment<select name="payment"><option>unpaid</option><option>paid</option></select></label>
              <label>Notes<input name="notes"/></label>
              <strong>Total {formatPaiseToINR(total)||'—'}</strong>
              <button type="submit" disabled={busy}>Create Confirmed Order</button>
            </form>
            <div className="lg:col-span-8 space-y-3">
              {orders.length === 0 ? (
                <p className="text-sm text-subtle">No orders recorded yet.</p>
              ) : (
                orders.map((o) => (
                  <div key={o._id} className="p-4 bg-panel border border-accent/20 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-highlight">
                        {o.orderNumber} · {formatPaiseToINR(o.totalPaise)} · {o.paymentStatus} · {o.customerName} ({o.customerPhone})
                      </p>
                      <p className="text-xs text-subtle">
                        {o.items.map((i) => `${i.productName} ${i.variantLabel} × ${i.quantity}`).join(', ')}
                      </p>
                    </div>
                    <select
                      value={o.status}
                      onChange={(e) => run(()=>handleUpdateOrderStatus(o._id, e.target.value))}
                      className="px-3 py-1.5 bg-canvas border border-accent/30 text-xs"
                    >
                      {['Enquiry', 'Pending confirmation', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled', 'Returned'].map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="space-y-3">
            {enquiries.length === 0 ? (
              <p className="text-sm text-subtle">No enquiries submitted yet.</p>
            ) : (
              enquiries.map((eq) => (
                <div key={eq._id} className="p-4 bg-panel border border-accent/20 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-highlight">
                      {eq.name} · {eq.phone} ({eq.enquiryType})
                    </p>
                    <p className="text-xs text-ink/80">{eq.message}</p>
                      <p>{eq.preferredFragrance} · {eq.pinCode} · {new Date(eq.createdAt).toLocaleString()}</p>
                      <a className="underline" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${eq.phone.replace(/\D/g,'').replace(/^(\d{10})$/,'91$1')}?text=${encodeURIComponent('Hello '+eq.name+', following up on your Dada Perfume enquiry about '+(eq.preferredFragrance||'our fragrances')+'.')}`}>Reply on WhatsApp</a>
                  </div>
                  <select
                    value={eq.status}
                    onChange={(e) => run(()=>handleUpdateEnquiryStatus(eq._id, e.target.value))}
                    className="px-3 py-1.5 bg-canvas border border-accent/30 text-xs"
                  >
                    {['new', 'contacted', 'resolved', 'archived'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              ))
            )}
          </div>
        )}

        {/* REVIEWS */}
        {tab === 'reviews' && (
          <div className="space-y-3">
            <p className="text-xs text-subtle">
              Only approved genuine reviews appear on the public website ({reviews.length} total).
            </p>
            {reviews.map(r=><div key={r._id} className="p-3">{r.customerName} · {r.reviewText}
              <button className="ml-4 underline" onClick={()=>run(async()=>{await apiFetch('/admin/reviews/'+r._id+'/approve',{method:'PATCH',body:JSON.stringify({isApproved:!r.isApproved})})})}>{r.isApproved?'Hide':'Approve'}</button></div>)}
          </div>
        )}

        {/* SETTINGS */}
        {tab === 'settings' && settings && (
          <div className="p-6 bg-panel border border-accent/25 space-y-4 max-w-xl">
            <h2 className="font-display text-2xl">Website Settings</h2>
            <p className="text-xs text-subtle">WhatsApp Number: {settings.whatsappNumber}</p>
            <p className="text-xs text-subtle">Secondary Phone: {settings.secondaryPhone}</p>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm">Show AXTREVA Footer Credit</span>
              <button
                type="button"
                onClick={() => handleToggleAxtrevaCredit(settings.showAxtrevaCredit)}
                className="px-4 py-1.5 border border-accent text-xs uppercase"
              >
                {settings.showAxtrevaCredit ? 'Enabled' : 'Hidden'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
