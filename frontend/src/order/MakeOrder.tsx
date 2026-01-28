import { useEffect, useState } from "react";
import SelectStore, { type StoreProps } from "./SelectStore";
import {
  createOrder,
  fetchAllProducts,
  fetchStoreProducts,
  fetchStores,
} from "@/api/store.api";
import type {
  InputForOrderProduct,
  ProductType,
  StoreProductsType,
} from "@/interface/interface";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import SelectProduct from "./SelectProduct";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {  Trash2Icon } from "lucide-react";
import { toast } from "sonner";
import SelectProductAll from "./SelectAllProducts";

const findType = (sourceType: string, destinationType: string) => {
  let type = "";
  if (sourceType === "warehouse" && destinationType === "warehouse") {
    type = "warehouse_to_warehouse";
  } else if (sourceType === "warehouse" && destinationType === "retail") {
    type = "warehouse_to_retail";
  }
  else if (sourceType==="retail" && destinationType==="retail"){
    type="retail_to_retail"
  }
  else if(sourceType==="retail" && destinationType==="warehouse"){
    type="retail_to_warehouse"
  }
  return type;
};

const MakeOrder = ({ handleOpenChange }: { handleOpenChange: () => void }) => {
  const [source, setSource] = useState<string | undefined>(undefined);
  const [destination, ssetDestination] = useState<string | undefined>(
    undefined
  );
  const [stores, setStores] = useState<StoreProps[]>([]);
  const [stores1, setStores1] = useState<StoreProps[]>([]);
  const [type, setType] = useState(false);
  const [storeProducts, setStoreProducts] = useState<StoreProductsType[]>([]);
  const [storeProducts2, setStoreProducts2] = useState<StoreProductsType[]>([]);
  const [productId, setProductId] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<InputForOrderProduct[]>([]);
  const [allProducts, setAllProducts] = useState<ProductType[]>([]);
  const [availableProducts, setAvailableProducts] = useState<ProductType[]>([]);

  useEffect(() => {
    const fetchStore = async () => {
      const response = await fetchStores();
      setStores(response.data);
      setStores1(response.data);
    };
    fetchStore();
  }, []);

  useEffect(() => {
    const handleNew = () => {
      console.log("called");
      setQuantity(0);
      setProductId(undefined);
      setSource(undefined);
      ssetDestination(undefined);
      setStoreProducts([]);
      setStoreProducts2([]);
      setProducts([]);
    };
    handleNew();
  }, [type]);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetchAllProducts();
      console.log("Haiiiii", response);
      setAllProducts(response.data);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchStoreProduct = async (storeId: string) => {
      const response = await fetchStoreProducts(storeId);
      console.log(response);
      setStoreProducts(response.data);
      setStoreProducts2(response.data);
    };

    if (type === false) {
      if (!source) {
        return;
      }
      fetchStoreProduct(source);
    } else {
      if (!destination) {
        return;
      }
      fetchStoreProduct(destination);
    }
  }, [source, destination, type]);

  useEffect(() => {
    setAvailableProducts(allProducts);
  }, [allProducts]);

  const findStoreType = (storeId: string) => {
    return stores1.find((st) => st.storeId === storeId)?.storeType;
  };

  const handleInsert = () => {
    if (!productId) return;
    if (quantity === 0) {
      toast.error("Quantity cannot be zero");
      return;
    }
    if (
      type === false &&
      storeProducts.find((pr) => pr.product.productId === productId)!.quantity <
        quantity
    ) {
      toast.error(`The quantity entered is greater than available stock`);
      return;
    }
    setProducts((prev) => [...prev, { productId: productId, quantity }]);
    if (type === false) {
      setStoreProducts2((prev) =>
        prev.filter((p) => p.product.productId !== productId)
      );
    } else {
      setAvailableProducts((prev) =>
        prev.filter((p) => p.productId !== productId)
      );
    }
    setProductId(undefined);
    setQuantity(0);
  };

  const handleSubmit = async () => {
    try {
      let payload;
      setLoading(true);
      if (type === false) {
        if (!source || !destination || products.length === 0) {
          toast.error("All are required fields");
          return;
        }
        payload = {
          sourceId: source,
          destinationId: destination,
          type: findType(findStoreType(source), findStoreType(destination)),
          products: products,
        };
      } else {
        if (!destination || products.length === 0) {
          toast.error("All field are required");
          return;
        }
        payload = {
          // sourceId:null,
          destinationId: destination,
          products: products,
          type: "purchase",
        };
      }

      const response = await createOrder(payload);
      toast.success(response.message);
      setQuantity(0);
      setProductId(undefined);
      setSource(undefined);
      ssetDestination(undefined);
      setStoreProducts([]);
      setStoreProducts2([]);
      setProducts([]);
      handleOpenChange();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="">
      <div className="flex justify-end items-center gap-2">
        <Label>
          {type ? "Add Product to warehouse" : "Transfer product to store"}
        </Label>
        <Switch checked={type} onCheckedChange={(type) => setType(type)} />
      </div>

      <div>
        {!type && (
          <SelectStore
            label="source"
            store={source}
            setStore={setSource}
            stores={
              destination
                ? stores.filter((st) => st.storeId !== destination)
                : stores
            }
          />
        )}
        <SelectStore
          label={type ? "warehouse" : "destination"}
          store={destination}
          setStore={ssetDestination}
          stores={
            type
              ? stores.filter((st) => st.storeType === "warehouse")
              : source
              ? stores.filter((st) => st.storeId !== source)
              : stores
          }
        />
      </div>

      <div className="">
        {!type && (
          <SelectProduct
            label="Select Product"
            productId={productId}
            setProductId={setProductId}
            products={storeProducts2}
          />
        )}

        {type && (
          <SelectProductAll
            label="Select Product"
            productId={productId}
            setProductId={setProductId}
            products={availableProducts}
          />
        )}
        {productId && (
          <div className="grid grid-cols-2 items-center p-3 space-y-2 gap-2">
            <div className="space-y-2">
              <Label>Quantity</Label>
              <Input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                min="1"
                // max={String(
                //   storeProducts.filter(
                //     (pr) => pr.product.productId === productId
                //   )[0].quantity
                // )}
              />
            </div>
            <div className="pt-3">
              <Button onClick={handleInsert}>Insert</Button>
            </div>
          </div>
        )}
      </div>
      <div>
        {products.length > 0 && (
          <div>
            <Table>
              <TableCaption>List of entered items</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableCell>SI.No</TableCell>
                  <TableCell>Product Name</TableCell>
                  <TableCell>Unit Price</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Total Price</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {!type &&
                  products.map((pr, index) => {
                    const product = storeProducts.find(
                      (product) => product.product.productId === pr.productId
                    );
                    const totalPrice =
                      pr.quantity * product!.product.productPrice;
                    return (
                      <TableRow key={pr.productId}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{product?.product.productName}</TableCell>
                        <TableCell>{product?.product.productPrice}</TableCell>
                        <TableCell>{pr.quantity}</TableCell>
                        <TableCell>{totalPrice}</TableCell>
                        <TableCell>
                          <Trash2Icon
                            size="18"
                            onClick={() => {
                              const current = storeProducts.find(
                                (p) => p.product.productId === pr.productId
                              );
                              if (!current) {
                                return;
                              }
                              setStoreProducts2((prev) => [...prev, current]);
                              setProducts(
                                products.filter(
                                  (pr) =>
                                    pr.productId !== product?.product.productId
                                )
                              );
                              setProductId(undefined);
                              setQuantity(0);
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                {type &&
                  products.map((pr, index) => {
                    const product = allProducts.find(
                      (product) => product.productId === pr.productId
                    );
                    const totalPrice = pr.quantity * product!.productPrice;
                    return (
                      <TableRow key={pr.productId}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{product?.productName}</TableCell>
                        <TableCell>{product?.productPrice}</TableCell>
                        <TableCell>{pr.quantity}</TableCell>
                        <TableCell>{totalPrice}</TableCell>
                        <TableCell>
                          <Trash2Icon
                            size="18"
                            onClick={() => {
                              const removed = allProducts.find(
                                (p) => p.productId === pr.productId
                              );

                              if (!removed) return;

                              setAvailableProducts((prev) => [
                                ...prev,
                                removed,
                              ]);
                              setProducts((prev) =>
                                prev.filter((p) => p.productId !== pr.productId)
                              );
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
      <div className="flex justify-end px-3">
        <Button onClick={handleSubmit} disabled={loading}>
          Purchase
        </Button>
      </div>
    </div>
  );
};

export default MakeOrder;
