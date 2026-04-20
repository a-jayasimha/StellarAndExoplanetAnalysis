public class HabitabilityCalculator {
    public double getInnerBoundary(double luminosity) {
        return Math.sqrt(luminosity / 1.1);
    }
    public double getOuterBoundary(double luminosity) {
        return Math.sqrt(luminosity / 0.53);
    }
    public boolean isInHabitableZone(Planet planet, double luminosity){
        double innerBoundary = getInnerBoundary(luminosity);
        double outerBoundary = getOuterBoundary(luminosity);
        double distance = planet.getDistanceFromStar();
        if (distance >= innerBoundary && distance <= outerBoundary) {
            return true;
        } else {
            return false;
        }
    }
    public boolean isPotentiallyHabitable(Planet planet, double luminosity) {
        boolean inZone = isInHabitableZone(planet, luminosity);
        boolean rockySize = planet.getRadius() <= 1.8;
        boolean rockyMass = planet.getMass() <= 10;
        if (inZone && rockySize && rockyMass) {
            return true;
        } else {
            return false;
        }
    }
}
