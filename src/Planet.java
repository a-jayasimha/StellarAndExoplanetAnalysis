public class Planet {
    private double mass;
    private double radius;
    private double distanceFromStar;
    public Planet (double mass, double radius, double distanceFromStar) {
        this.mass=mass;
        this.radius=radius;
        this.distanceFromStar=distanceFromStar;
    }
    public double getMass (){
        return mass;
    }
   public double getRadius () {
       return radius;
   }
   public double getDistanceFromStar () {
        return distanceFromStar;
   }
   public double compareMassToJupiter () {
        return mass/317.8;
   }
   public double compareRadiusToJupiter () {
        return radius/11.2;
   }

}

