import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { MultiImageUpload } from './MultiImageUpload';
import { getProductImages } from '@/lib/product-utils';
import type { Product } from '@/data/products';

type ProductSpecsDetails = NonNullable<Product['specsDetails']>;

const productSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  slug: z.string().min(1, 'Slug is required'),
  name: z.string().min(2, 'Name is required'),
  category: z.enum(['Phones', 'Laptops', 'Tablets']),
  price: z.coerce.number().min(0),
  specs: z.string().min(5, 'Specs are required'),
  images: z.array(z.string().url()).min(1, 'Add at least one image'),
  badge: z.enum(['Best Seller', 'New', 'Deal', 'none']).default('none'),
  featured: z.boolean().default(false),
  warranty: z.string().default('12 months'),
  stockStatus: z.enum(['In Stock', 'Out of Stock', 'Pre-order']).default('In Stock'),
});

type ProductFormValues = z.infer<typeof productSchema>;

type ProductPayload = Omit<ProductFormValues, 'badge'> & {
  badge?: 'Best Seller' | 'New' | 'Deal';
  specsDetails?: ProductSpecsDetails;
};

function toProductPayload(values: ProductFormValues): ProductPayload {
  const { badge, ...rest } = values;
  
  // Parse specs into specsDetails
  const specsDetails: ProductSpecsDetails = {};
  const specsParts = rest.specs.split('·').map(s => s.trim());
  specsParts.forEach(part => {
    const colonParts = part.split(':');
    if (colonParts.length > 1) {
      const key = colonParts[0].trim().toLowerCase().replace(/\s+/g, '');
      const value = colonParts.slice(1).join(':').trim();
      if (key.includes('processor') || key.includes('cpu')) specsDetails.processor = value;
      else if (key.includes('ram')) specsDetails.ram = value;
      else if (key.includes('storage') || key.includes('ssd') || key.includes('memory')) specsDetails.storage = value;
      else if (key.includes('screen') || key.includes('display')) specsDetails.screenSize = value;
      else if (key.includes('battery')) specsDetails.battery = value;
      else if (key.includes('weight')) specsDetails.weight = value;
      else if (key.includes('color')) specsDetails.color = value;
    }
  });
  
  return { 
    ...rest, 
    badge: badge === 'none' ? undefined : badge,
    specsDetails: Object.keys(specsDetails).length > 0 ? specsDetails : undefined
  };
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

interface ProductFormProps {
  initialValues?: Partial<ProductPayload>;
  onSubmit: (values: ProductPayload) => void;
  isLoading?: boolean;
}

export const ProductForm = ({ initialValues, onSubmit, isLoading }: ProductFormProps) => {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      id: initialValues?.id || '',
      slug: initialValues?.slug || generateSlug(initialValues?.name || ''),
      name: initialValues?.name || '',
      category: (initialValues?.category as any) || 'Phones',
      price: initialValues?.price || 0,
      specs: initialValues?.specs || '',
      images: initialValues ? getProductImages(initialValues as Product) : [],
      badge: initialValues?.badge ?? 'none',
      featured: initialValues?.featured || false,
      warranty: initialValues?.warranty || '12 months',
      stockStatus: initialValues?.stockStatus || 'In Stock',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((values) => {
        // Auto-generate slug if not manually set or if it matches the old auto-generated pattern
        const nameSlug = generateSlug(values.name);
        if (!values.slug || values.slug === form.getValues('name')?.toLowerCase().replace(/[^a-z0-9]+/g, '-')) {
          values.slug = nameSlug;
        }
        onSubmit(toProductPayload(values));
      })} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="id"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product ID (e.g. phn-01)</FormLabel>
                <FormControl>
                  <Input placeholder="phn-01" {...field} disabled={!!initialValues?.id} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Phones">Phones</SelectItem>
                    <SelectItem value="Laptops">Laptops</SelectItem>
                    <SelectItem value="Tablets">Tablets</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Product Name</FormLabel>
              <FormControl>
                <Input placeholder="Prime Edge X9 Pro" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL Slug</FormLabel>
              <FormControl>
                <Input placeholder="prime-edge-x9-pro" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price (KES)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="badge"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Badge (Optional)</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="No badge" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="Best Seller">Best Seller</SelectItem>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="Deal">Deal</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="specs"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Specifications</FormLabel>
              <FormControl>
                <Textarea placeholder='Processor: Snapdragon 8 Gen 3 · RAM: 12GB · Storage: 256GB · Screen Size: 6.7" AMOLED' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="warranty"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Warranty</FormLabel>
                <FormControl>
                  <Input placeholder="12 months" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="stockStatus"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stock Status</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="In Stock">In Stock</SelectItem>
                    <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                    <SelectItem value="Pre-order">Pre-order</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="images"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Product Images</FormLabel>
              <FormControl>
                <MultiImageUpload value={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="featured"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                  Featured Product
                </FormLabel>
                <p className="text-sm text-muted-foreground">
                  This product will appear in the "Featured" section and on the home page.
                </p>
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Saving...' : initialValues ? 'Update Product' : 'Add Product'}
        </Button>
      </form>
    </Form>
  );
};
