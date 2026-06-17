import { useShow } from "@refinedev/core";
import { ClassDetails } from "@/types";
import { ShowView, ShowViewHeader } from "@/components/refine-ui/views/show-view";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { AdvancedImage } from "@cloudinary/react";
import { bannerPhoto } from "@/lib/cloudinary";


export default function ShowClassDetails () {
  const { query } = useShow<ClassDetails>({ resource: 'classes' });

  const classDetails = query.data?.data;
  const { isLoading, isError } = query;


  if (!classDetails || isLoading || isError) {
    return (
      <ShowView className="class-view class-show">
        <ShowViewHeader
          resource="classes"
          title="Class Details"
        />

        <p className="state-message">
          {
            isLoading
              ? 'Loading class details...'
              : isError
                ? 'Failed to load class details!'
                : 'Class details not found!'
          }
        </p>
      </ShowView>
    )
  }

  const teacherName = classDetails.teacher?.name ?? 'Unknown';
  const teacherInitials = teacherName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map( (part) => part[0]?.toUpperCase() )
    .join('')
  
  const placeholderUrl = `https://placehold.co/600x400?text=${encodeURIComponent(teacherInitials || 'NA')}`;

  const {
    bannerUrl, name, description,
    status, capacity, bannerCldPubId,
    subject, teacher, department
  } = classDetails;

  return (
    <ShowView className="class-view class-show">
      <ShowViewHeader
        resource="classes"
        title="Class Details"
      />

      <div className="banner">
        {
          bannerUrl && bannerCldPubId && name?.trim()
            ? <AdvancedImage
                alt="Class banner"
                cldImg={
                  bannerPhoto(bannerCldPubId, name.trim())
                }
              />
            : <div className="placeholder" />
        }
      </div>

      <Card className="details-card">
        <div className="details-header">
          <div>
            <h1>{ name }</h1>
            <p>{ description }</p>
          </div>

          <div>
            <Badge
              variant="outline"
            >
              { capacity } spots
            </Badge>
            <Badge
              variant={
                status === 'active'
                  ? 'default'
                  : 'secondary'
              }
              data-status={ status }
            >
              { status.toUpperCase() }
            </Badge>
          </div>
        </div>

        <div className="details-grid">
          <div className="instructor">
            <p>Instructor</p>
            <div>
              <img
                src={ teacher?.image ?? placeholderUrl }
                alt={ teacherName }
              />

              <div>
                <p>{ teacherName }</p>
                <p>{ teacher?.email }</p>
              </div>
            </div>
          </div>
          
          <div className="department">
            <p>Department</p>
            <div>
              <p>{ department?.name }</p>
              <p>{ department?.description }</p>
            </div>
          </div>
        </div>
        
        <Separator />

        <div className="subject">
          <p>Subject</p>
          <div>
            <Badge
              variant="outline"
            >
              Code: { subject?.code }
            </Badge>
            <p>{ subject?.name }</p>
            <p>{ subject?.description }</p>
          </div>
        </div>

        <Separator />

        <div className="join">
          <h2>Join Class</h2>
          <ol>
            <li>Ask your teacher for the invite</li>
            <li>Click on "Join Class" button</li>
            <li>Paste the code and click "Join"</li>
          </ol>
        </div>

        <Button
          size="lg"
          className="w-full"
        >
          Join Class
        </Button>
      </Card>
    </ShowView>
  );
}