import React, { useState, ChangeEvent } from "react";
import AdminSidebar from "../../components/AdminSidebar";

const NewProduct = () => {
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<number>();
  const [stock, setStock] = useState<number>();
  const [photo, setPhoto] = useState<string>();

  const changeImageHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file: File | undefined = e.target.files?.[0];
    if (file) {
      const reader: FileReader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
    }
  };

  return (
    <div className="adminContainer">
      <AdminSidebar />

      <main className="newproduct">
        <article>
          <form
            onSubmit={(e: React.FormEvent) => {
              e.preventDefault();
            }}
          >
            <h2> New Product </h2>

            <div>
              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label>Price</label>
              <input
                type="number"
                value={price || ""}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
              />
            </div>

            <div>
              <label>Stock</label>
              <input
                type="number"
                value={stock || ""}
                onChange={(e) => setStock(Number(e.target.value))}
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

            {photo && <img src={photo} alt="New Product Preview" width="150" />}

            <button type="submit"> Create </button>
          </form>
        </article>
      </main>
    </div>
  );
};

export default NewProduct;
