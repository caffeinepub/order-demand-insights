import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Shirt } from 'lucide-react';

export function ServicesView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Services</h2>
        <p className="text-muted-foreground mt-2">
          Explore our service offerings and fashion items
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Services Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Services</CardTitle>
            </div>
            <CardDescription>
              Professional services tailored to your business needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              We offer a comprehensive range of professional services designed to help your business grow and succeed. 
              Our expert team provides customized solutions that align with your specific requirements and goals.
            </p>
          </CardContent>
        </Card>

        {/* Fashion Items Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Shirt className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Fashion Items</CardTitle>
            </div>
            <CardDescription>
              Curated collection of premium fashion products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Discover our carefully selected fashion items that combine style, quality, and affordability. 
              From everyday essentials to statement pieces, we have everything you need to elevate your wardrobe.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
