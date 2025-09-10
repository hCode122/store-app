import Input from "../form/input/InputField"
import Label from "../form/Label"
import TextArea from "../form/input/TextArea"
import Checkbox from "../form/input/Checkbox"
import { Dispatch, useState, SetStateAction  } from "react"
import DatePicker from "../form/date-picker"
import DropzoneComponent from "../form/form-elements/DropZone"
import Button from "../ui/button/Button"
import { instance } from "../../api/axiosInstance"
import ImagePreview from "../myComps/misc/ImagePreview"
interface AddFormProps {
    setAdd: Dispatch<SetStateAction<boolean>>;
    fetchData: Function
  }

  interface FormType {
    name: string;
    small_desc: string,
    desc: string,
    sku: string,
    price: string,
    has_discount: string,
    discount: string,
    start_discount: string,
    end_discount: string,
    quantity: string,
    category_id: string,
    brand_id: string,
  }
  

  
  const AddForm = ({ setAdd, fetchData }: AddFormProps) => {

    const [data, setData] = useState<FormType>({
        name: "",
        small_desc: "",
        desc: "",
        sku: "",
        price: "",
        has_discount: "",
        discount: "",
        start_discount: "",
        end_discount: "",
        quantity: "",
        category_id: "",
        brand_id: "",
      })

    const [files, setFiles] = useState<File[]>([])

    const handleImageChange = async (newFiles: File[]) => {
      const cleanFiles = await Promise.all(
        newFiles.map(async (file) => {
          const fileBuffer = await file.arrayBuffer();
          return new File([fileBuffer], file.name, {
            type: file.type,
            lastModified: file.lastModified
          });
        })
      );
      
      setFiles(prevFiles => [...prevFiles, ...cleanFiles]);
    };
   
    
    
    



    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setData(prev => ({ ...prev, [id]: value }));
      };

    const handleTextAreaChange = (s: string) => {
      setData(prev => ({...prev, ['desc']: s}))
    }
    
      const handleDateChange = (selectedDates: Date[], field: keyof FormType) => {
        if (selectedDates && selectedDates.length > 0) {
          const date = selectedDates[0]; 
          const formattedDate = date.toISOString().split('T')[0];
          
          setData(prev => ({
            ...prev,
            [field]: formattedDate
          }));
        } else {
          setData(prev => ({
            ...prev,
            [field]: ''
          }));
        }
      };

      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const formData = new FormData();
        
        Object.entries(data).forEach(([key, value]) => {
          if (value) formData.append(key, value);
        });
        
        formData.append("has_discount", discounted == true ? '1' : '0');
        
        files.forEach(file => {
          console.log(file)
          formData.append('images[]', file); 
        });

        console.log(formData)
        
        try {
          const response = await instance.post("/products", formData);
          console.log("Success:", response.data);
          
          setAdd(false)
          fetchData()
        } catch (error: any) {
          if (error.response) {
            console.log("Status:", error.response.status);
            console.log("Headers:", error.response.headers);
            console.log("Data:", error.response.data); 
            
            if (error.response.data.errors) {
              console.log("Validation errors:", error.response.data.errors);
            } else if (error.response.data.message) {
              console.log("Error message:", error.response.data.message);
            }
            
          } else if (error.request) {
            console.log("No response received:", error.request);
          } else {
            console.log("Error:", error.message);
          }
          
          console.log("Error config:", error.config);
        }
      };

    const [discounted, setDiscountState] = useState(false)
    return (
        <form onSubmit={handleSubmit} className="bg-white w-[550px] max-h-[70vh] rounded-md  z-50 p-6 relative gap-8 flex flex-col transition duration-200 opacity-[1] overflow-y-auto">
            <div>
            <Label className="font-[700] text-black ">Description options</Label>

            <div className="flex flex-col gap-4 mt-5">
                <div>
                    <Label htmlFor="name">Name</Label>
                    <Input type="text" id="name" onChange={handleInputChange} />
                </div>
                <div>
                    <Label htmlFor="sku">SKU</Label>
                    <Input type="text" id="sku" onChange={handleInputChange} />
                </div>
                <div>
                    <Label htmlFor="small_desc">ٍShort description</Label>
                    <Input type="text" id="small_desc" onChange={handleInputChange} />
                </div>
                <div>
                    <Label htmlFor="desc">long description</Label>
                    <TextArea value={data.desc} rows={4}   onChange={(value) => handleTextAreaChange(value)} />
                </div>
            
                </div>
              
            </div>
            <div>
                <Label className="font-[700] text-black ">Discount options</Label>
                <div className="flex flex-col gap-4 mt-5">
                <div className="" >
                    <Label htmlFor="discBox">Has discount </Label>
                    <Checkbox checked={discounted} onChange={setDiscountState}  />
                </div>
                <div>
                        <Label className={`${discounted == false? 'text-gray-500' : ''}`} htmlFor="discStart">Discount start date</Label>
                        
                        <DatePicker 
                        id="start_discount" 
                        disabled={!discounted}
                        onChange={(dates) => handleDateChange(dates, 'start_discount')}
                        placeholder="Select start date"
                      />              </div>
              
                    
                    <div className="">
                    <Label htmlFor="discount" className={`${discounted == false? 'text-gray-500' : ''}`}>Discount percentage</Label>
                    <Input type="text" id="discount" disabled={discounted == false} onChange={handleInputChange} />
                    </div>
          
                    <div>
                        <Label className={`${discounted == false? 'text-gray-500' : ''}`} htmlFor="discEnd">Discount end date</Label>
                        <DatePicker 
                          id="end_discount" 
                          disabled={!discounted}
                          onChange={(dates) => handleDateChange(dates, 'end_discount')}
                          placeholder="Select end date"
                        />
                    </div>
                </div>
            </div>
            <div>
                <Label className="font-[700] text-black ">Warehouse options</Label>
                <div className="flex flex-col gap-4 mt-5">

                <div className="flex gap-4">
                    <div className="">
                        <Label htmlFor="category_id">Category Id</Label>
                        <Input type="text" id="category_id" onChange={handleInputChange} />
                    </div>
                    <div className="">
                        <Label htmlFor="brand_id">Brand Id</Label>
                        <Input type="text" id="brand_id" onChange={handleInputChange} />
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="">
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input type="text" id="quantity" onChange={handleInputChange}/>
                    </div>
                    <div>
                        <Label htmlFor="price">Price in American dollars</Label>
                        <Input type="text" id="price" onChange={handleInputChange} />
                    </div>
                </div>
            </div>
            </div>

            <div className="">
                <Label className="pb-5 font-[700] text-black " htmlFor="images">Images</Label>
                <DropzoneComponent handleFile={handleImageChange} />
                <ImagePreview images={files} setImages={setFiles} />
            </div>
            <div className="flex justify-evenly">
                <Button  variant="primary">Submit</Button>
                <Button onClick={() => setAdd(false)} variant="outline">Cancel</Button>

            </div>
        </form>
    )
}

export default AddForm;