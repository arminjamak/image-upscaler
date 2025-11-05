# Footer Pages Plan

## User Request
Create three new pages accessible from footer navigation:
1. **About Page**: Image on left, text about Armin creating easy-to-use upscaler, button to portfolio
2. **Help Page**: FAQ section with questions about data storage, local processing, etc.
3. **Privacy Page**: Legal text about data handling and responsibilities

## Related Files
- @/polymet/layouts/upscaler-layout (to update) - Change footer links to About, Help, Privacy
- @/polymet/pages/about-page (to create) - About page with image and text
- @/polymet/pages/help-page (to create) - FAQ page
- @/polymet/pages/privacy-page (to create) - Privacy/legal page
- @/polymet/prototypes/image-upscaler-prototype (to update) - Add new routes

## TODO List
- [x] Upload user's image as asset - https://assets.polymet.ai/human-ivory-895033
- [x] Update footer links in layout to About, Help, Privacy with proper Link components
- [x] Create about-page with image on left, text on right, portfolio button
- [x] Create help-page with FAQ accordion
- [x] Create privacy-page with legal text
- [x] Update prototype to add new routes

## Important Notes
- User provided an image to use on the About page
- Portfolio link: www.arminjamak.com
- FAQ should cover: data storage location, local processing, no uploads
- Privacy should state: no data storage, not responsible for user creations
- Use Link components from react-router-dom for navigation
  
## Plan Information
*This plan is created when the project is at iteration 6, and date 2025-11-05T15:42:01.930Z*
