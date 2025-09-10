import Input from "../form/input/InputField"
import Label from "../form/Label"
import TextArea from "../form/input/TextArea"
import Checkbox from "../form/input/Checkbox"
import { Dispatch, useState, SetStateAction, useEffect  } from "react"
import DatePicker from "../form/date-picker"

import DropzoneComponent from "../form/form-elements/DropZone"
import Button from "../ui/button/Button"
import { instance } from "../../api/axiosInstance"
import ImagePreview from "../myComps/misc/ImagePreview"
import { Order, OrderExpanded } from "../../../types"
import { getProduct } from "../../api/tableHooks"

interface UpdateformProps {
    setUp: Dispatch<SetStateAction<number | undefined>>;
    id: number;
    fetchData: Function
}

interface FormType {
    name: string;
    small_desc: string;
    desc: string;
    sku: string;
    price: string;
    has_discount: string;
    discount: string;
    start_discount: string;
    end_discount: string;
    quantity: string;
    category_id: string;
    brand_id: string;
}

interface FullFormType extends FormType {
    images: File[];
}

const backendDataToFormData = (order: OrderExpanded): FullFormType => {
    return {
        name: order.name,
        small_desc: order.small_desc || '', 
        desc: order.desc || '',         
        sku: order.sku || '',              
        price: order.price.toString(),
        has_discount: order.has_discount,
        discount: order.discount? order.discount.toString() : 'false',
        start_discount: order.start_discount || '', 
        end_discount: order.end_discount || '',     
        quantity: order.quantity?.toString() || '0', 
        category_id: order.category.id.toString(),   
        brand_id: order.brand.id.toString(),        
        images: order.images || []
    };
};

const UpdateForm = ({ setUp, id, fetchData }: UpdateformProps) => {
    const [apiResponse, setApiResponse] = useState<OrderExpanded | undefined>();
    const [data, setData] = useState<FullFormType>({
        name: '',
        small_desc: '',
        desc: '',
        sku: '',
        price: '',
        has_discount: '0',
        discount: '',
        start_discount: '',
        end_discount: '',
        quantity: '',
        category_id: '',
        brand_id: '',
        images: []
    });
    const [discounted, setDiscountState] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response_data = await getProduct(id);
                
                if (response_data) {
                    const formData = backendDataToFormData(response_data);
                    console.log('Form Data:', formData);
                    
                    setData(formData);
                    setFiles(formData.images);
                    setDiscountState(formData.has_discount === '1');
                    setApiResponse(response_data); 

                }
            } catch (error) {
                console.error('Failed to fetch products:', error);
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
    }, [id]);

    useEffect(() => {
        if (apiResponse) {
            console.log('aa')
            const formData = backendDataToFormData(apiResponse);
            setData(formData);
            setFiles(formData.images);
            setDiscountState(formData.has_discount === '1');
        }
    }, [apiResponse]);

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
        
        setFiles(prev => [...prev, ...cleanFiles]);
        setData(prev => ({ ...prev, images: [...prev.images, ...cleanFiles] }));
    };

    const removeImage = (index: number) => {
        const newFiles = files.filter((_, i) => i !== index);
        setFiles(newFiles);
        setData(prev => ({ ...prev, images: newFiles }));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setData(prev => ({ ...prev, [id]: value }));
    };

    const handleTextAreaChange = (s: string) => {
        setData(prev => ({ ...prev, desc: s }));
    };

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

    const handleDiscountToggle = (checked: boolean) => {
        setDiscountState(checked);
        setData(prev => ({ ...prev, has_discount: checked ? '1' : '0' }));
        
        if (!checked) {
            setData(prev => ({
                ...prev,
                discount: '',
                start_discount: '',
                end_discount: ''
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('name', data.name || '');
        formData.append('small_desc', data.small_desc || '');
        formData.append('desc', data.desc || '');
        formData.append('sku', data.sku || '');
        formData.append('price', data.price || '');
        formData.append('has_discount', discounted ? '1' : '0');
        formData.append('discount', discounted ? data.discount : '0'); 
        formData.append('start_discount', data.start_discount || '');
        formData.append('end_discount', data.end_discount || '');
        formData.append('quantity', data.quantity || '0');
        formData.append('category_id', data.category_id || '');
        formData.append('brand_id', data.brand_id || '');
        
        files.forEach((file, index) => {
            if (file instanceof File) {
            formData.append('images[]', file);
            }
        });
        

        try {
            const response = await instance.post(`/products/${id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    
                }
                        });
            setUp(undefined)
            fetchData()

            console.log("Update successful:", response.data);
            setUp(undefined); 
        } catch (error: any) {
            console.error("Update failed:", error.response?.data);
        }
    };

    return (
        data &&  <form onSubmit={handleSubmit} className="bg-white w-[550px] max-h-[70vh] rounded-md z-50 p-6 relative gap-8 flex flex-col transition duration-200 opacity-[1] overflow-y-auto">
            <div>
                <Label className="font-[700] text-black">Description options</Label>
                <div className="flex flex-col gap-4 mt-5">
                    <div>
                        <Label htmlFor="name">Name</Label>
                        <Input value={data.name} type="text" id="name" onChange={handleInputChange} />
                    </div>
                    <div>
                        <Label htmlFor="sku">SKU</Label>
                        <Input value={data.sku} type="text" id="sku" onChange={handleInputChange} />
                    </div>
                    <div>
                        <Label htmlFor="small_desc">Short description</Label>
                        <Input value={data.small_desc} type="text" id="small_desc" onChange={handleInputChange} />
                    </div>
                    <div>
                        <Label htmlFor="desc">Long description</Label>
                        <TextArea value={data.desc} rows={4} onChange={handleTextAreaChange} />
                    </div>
                </div>
            </div>
            
            <div>
                <Label className="font-[700] text-black">Discount options</Label>
                <div className="flex flex-col gap-4 mt-5">
                    <div>
                        <Label htmlFor="discBox">Has discount</Label>
                        <Checkbox checked={discounted} onChange={handleDiscountToggle} />
                    </div>
                    <div>
                        <Label className={!discounted ? 'text-gray-500' : ''} htmlFor="discStart">
                            Discount start date
                        </Label>
                        <DatePicker 
                            id="start_discount" 
                            disabled={!discounted}
                            onChange={(dates) => handleDateChange(dates, 'start_discount')}
                            placeholder="Select start date"
                            defaultDate={data.start_discount ? new Date(data.start_discount) : undefined}
                        />
                    </div>
                    <div>
                        <Label className={!discounted ? 'text-gray-500' : ''} htmlFor="discount">
                            Discount percentage
                        </Label>
                        <Input 
                            value={data.discount} 
                            type="text" 
                            id="discount" 
                            disabled={!discounted} 
                            onChange={handleInputChange} 
                        />
                    </div>
                    <div>
                        <Label className={!discounted ? 'text-gray-500' : ''} htmlFor="discEnd">
                            Discount end date
                        </Label>
                        <DatePicker 
                            id="end_discount" 
                            disabled={!discounted}
                            onChange={(dates) => handleDateChange(dates, 'end_discount')}
                            placeholder="Select end date"
                            defaultDate={data.end_discount ? new Date(data.end_discount) : undefined}
                        />
                    </div>
                </div>
            </div>
            
            <div>
                <Label className="font-[700] text-black">Warehouse options</Label>
                <div className="flex flex-col gap-4 mt-5">
                    <div className="flex gap-4">
                        <div>
                            <Label htmlFor="category_id">Category Id</Label>
                            <Input value={data.category_id} type="text" id="category_id" onChange={handleInputChange} />
                        </div>
                        <div>
                            <Label htmlFor="brand_id">Brand Id</Label>
                            <Input value={data.brand_id} type="text" id="brand_id" onChange={handleInputChange} />
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div>
                            <Label htmlFor="quantity">Quantity</Label>
                            <Input value={data.quantity} type="text" id="quantity" onChange={handleInputChange}/>
                        </div>
                        <div>
                            <Label htmlFor="price">Price in American dollars</Label>
                            <Input value={data.price} type="text" id="price" onChange={handleInputChange} />
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <Label className="pb-5 font-[700] text-black">Images</Label>
                <DropzoneComponent handleFile={handleImageChange} />
                <ImagePreview images={files} setImages={setFiles} />
            </div>
            
            <div className="flex justify-evenly">
                <Button variant="primary">Update Product</Button>
                <Button onClick={() => setUp(undefined)} variant="outline">Cancel</Button>
            </div>
        </form>
    );
};

export default UpdateForm;