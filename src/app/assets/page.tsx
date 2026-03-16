import cloudinary from "@/lib/cloudinary"

export default async function AssetsPage() {

  const result = await cloudinary.search
    .expression("folder:next_uploads")
    .sort_by("created_at", "desc")
    .max_results(30)
    .execute()

  const images = result.resources

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Uploaded Assets</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img: any) => (
          <div key={img.public_id} className="rounded-lg overflow-hidden border">
            <img
              src={img.secure_url}
              alt="uploaded"
              className="w-full h-48 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}