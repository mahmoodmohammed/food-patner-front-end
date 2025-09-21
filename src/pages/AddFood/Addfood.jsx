import React,{useState}from "react";
import uploadfile from "../../assets/upload-file.jpg";
import { addfood } from "../../services/FoodService";
import { toast } from "react-toastify";

export const Addfood = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
  });

  const [image, setImage] = React.useState(false);

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.error("Please select an image");
      return;
    }
  setLoading(true);
    try {
      const response = await addfood(data, image);
      if (response.status === 200) {
        toast.success("Food added successfully");
        setData({ name: "", description: "", category: "", price: "" });
        setImage(null);
      }
    } catch (error) {
      console.error("Error while adding food:", error);
      toast.error("Error while adding food");
    }
    setLoading(false); 
  };

  return (
    <div className="mx-2 mt-2">
      <div className="row">
        <div className="card col-md-4">
          <div className="card-body">
            <h2 className="mb-4 text-muted">Add Food</h2>
            <form onSubmit={onSubmitHandler}>
              {/* Image Upload */}
              <div className="mb-3">
                <label htmlFor="image" className="form-label">
                  <img
                    src={image ? URL.createObjectURL(image) : uploadfile}
                    alt="preview"
                    width={98}
                  />
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="image"
                  hidden
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              {/* Name */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  required
                  onChange={onChangeHandler}
                  value={data.name}
                  placeholder="Hyderabadi Dum Biryani"
                />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="description"
                  name="description"
                  required
                  onChange={onChangeHandler}
                  value={data.description}
                  placeholder="Our special item"
                />
              </div>

              {/* Category */}
              <div className="mb-3">
                <label htmlFor="category" className="form-label">
                  Category
                </label>
                <select
                  name="category"
                  id="category"
                  className="form-control"
                  required
                  onChange={onChangeHandler}
                  value={data.category}
                >
                  <option value="">Select Category</option>
                  <option value="Biryani">Biryani</option>
                  <option value="Cake">Cake</option>
                  <option value="Burger">Burger</option>
                  <option value="Pizza">Pizza</option>
                  <option value="Rolls">Rolls</option>
                  <option value="Salad">Salad</option>
                  <option value="Ice Cream">Ice Cream</option>
                </select>
              </div>

              {/* Price */}
              <div className="mb-3">
                <label htmlFor="price" className="form-label">
                  Price
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="price"
                  name="price"
                  required
                  onChange={onChangeHandler}
                  value={data.price}
                  placeholder="$250"
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Uploading..." : "Save"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Addfood;
