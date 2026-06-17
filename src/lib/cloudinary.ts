import { Cloudinary } from "@cloudinary/url-gen";
import { fill } from "@cloudinary/url-gen/actions/resize";
import { format, quality, dpr } from "@cloudinary/url-gen/actions/delivery";
import { source } from "@cloudinary/url-gen/actions/overlay";
import { text } from "@cloudinary/url-gen/qualifiers/source";
import { TextStyle } from "@cloudinary/url-gen/qualifiers/textStyle";
import { Position } from "@cloudinary/url-gen/qualifiers/position";
import { compass } from "@cloudinary/url-gen/qualifiers/gravity";

import { CLOUDINARY_CLOUD_NAME } from "@/constants";


const cld = new Cloudinary({
  cloud: {
    cloudName: CLOUDINARY_CLOUD_NAME
  }
});


export const bannerPhoto = ( imageCldPubId: string, name: string ) => {
  if (!imageCldPubId || !name)
    throw new Error("Missing parameters for bannerPhoto")
  
  return cld
    .image(imageCldPubId)
    .resize( fill() )
    .delivery(
      format('auto')
    )
    .delivery(
      quality('auto')
    )
    .delivery(
      dpr('auto')
    )
    .overlay(
      source(
        text(
          name,
          new TextStyle('roboto', 100)
            .fontWeight('bold')
        )
        .textColor('white')
      )
      .position(
        new Position()
          .gravity( compass('west') )
          .offsetY(0.2)
          .offsetX(0.02)
      )
    );
}