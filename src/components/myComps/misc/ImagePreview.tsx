import { instance } from "../../../api/axiosInstance";
import TrashBinIcon from "../../../icons/trash.svg";
import { Dispatch, SetStateAction } from "react";

type ServerImage = {
  id: number;
  file_name: string;
};

const ImagePreview = ({
  images,
  setImages,
}: {
  images: (File | string | ServerImage)[];
  setImages: Dispatch<SetStateAction<(File | string | ServerImage)[]>>;
}) => {
  const removeLocalFile = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeOnlineImage = async (serverImage: ServerImage, index: number) => {
    try {
      await instance.post(`/products-deleteSingleImage/${serverImage.id}`);
      setImages((prev) => prev.filter((_, i) => i !== index));
    } catch (err) {
      console.error("Failed to delete online image:", err);
    }
  };

  const getImageSrc = (image: File | string | ServerImage) => {
    if (image instanceof File) {
      return URL.createObjectURL(image);
    } else if (typeof image === "string") {
      return image;
    } else if ("file_name" in image) {
      return image.file_name;
    }
    return "";
  };

  const handleRemove = (image: File | string | ServerImage, index: number) => {
    if (image instanceof File || typeof image === "string") {
      removeLocalFile(index);
    } else if ("id" in image) {
      removeOnlineImage(image, index);
    }
  };

  return (
    <div className="p-2 rounded-md grid grid-cols-4 gap-2 w-full">
      {images.map((image, index) => (
        <div key={index} className="relative">
          <img
            className="rounded-lg object-cover w-full h-32"
            src={getImageSrc(image)}
          />
          <img
            onClick={() => handleRemove(image, index)}
            className="bg-red-500 rounded-full p-1 absolute top-0 right-0 cursor-pointer"
            src={TrashBinIcon}
          />
        </div>
      ))}
    </div>
  );
};

export default ImagePreview;
