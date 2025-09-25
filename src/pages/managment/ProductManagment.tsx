import  { useState, ChangeEvent, type FormEvent } from "react";
import AdminSidebar from "../../components/AdminSidebar";
const img =
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8MHx8MHx8&auto=format&fit=crop&w=1000&q=80";

const ProductManagment = () => {
  const [name, setName] = useState<string>("PUMA");
  const [price, setPrice] = useState<number>(2000);
  const [stock, setStock] = useState<number>(10);
  const [photo, setPhoto] = useState<string>(img);

  const [nameUpdate, setNameUpdate] = useState<string>(name);
  const [priceUpdate, setPriceUpdate] = useState<number>(price);
  const [stockUpdate, setStockUpdate] = useState<number>(stock);
  const [photoUpdate, setPhotoUpdate] = useState<string>(photo);

  const changeImageHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file: File | undefined = e.target.files?.[0];
    if (file) {
      const reader: FileReader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setPhotoUpdate(reader.result as string);
      };
    }
  };
  const submiteHandler =(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    setName(nameUpdate)
    setPrice(priceUpdate)
    setStock(stockUpdate)
    setPhoto(photoUpdate)
    
  }

  return (
    <div className="adminContainer">
      <AdminSidebar />

      <main className="newproduct">
        <section>
            <strong>
                Id-Asmkswffmdkef
            </strong>
            <img src={photo} alt="Product"/>
            <p> {name}</p>{
                stock>0?(
                    <span className="green"> {stock}-Available</span>
                ):(<span className="red">NotAvailable</span>)
            }
            <h3>${price}</h3>
        </section>
        <article>
          <form
            onSubmit={submiteHandler}
          >
            <h2> Manage </h2>

            <div>
              <label>Name</label>
              <input
                type="text"
                value={nameUpdate}
                onChange={(e) => setNameUpdate(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Price</label>
              <input
                type="number"
                value={priceUpdate}
                onChange={(e) => setPriceUpdate(Number(e.target.value))}
                required
              />
            </div>

            <div>
              <label>Stock</label>
              <input
                type="number"
                value={stockUpdate }
                onChange={(e) => setStockUpdate(Number(e.target.value))}
                required
              />
            </div>

            <div>
              <label>Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={changeImageHandler}
                required
              />
            </div>

            {photoUpdate && <img src={photoUpdate} alt="New Product Preview" width="150" />}

            <button type="submit"> Update </button>
          </form>
        </article>
      </main>
    </div>
  );
};




export default ProductManagment