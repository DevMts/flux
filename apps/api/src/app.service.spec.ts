import { AppService } from './app.service';

describe('AppService', () => {
  let service: AppService;

  beforeEach(() => {
    service = new AppService();
  });

  describe('getHealth', () => {
    it('should return the application health status', () => {
      const result = service.getHealth();

      expect(result.status).toBe('ok');
      expect(result.application).toBe('Flux API');
      expect(result.version).toBe('1.0.0');
      expect(result.uptime).toBeGreaterThanOrEqual(0);
      expect(result.environment).toEqual(expect.any(String));
      expect(result.timestamp).toEqual(expect.any(String));
    });

    it('should return uptime as an integer', () => {
       const result = service.getHealth();
       
       expect(Number.isInteger(result.uptime)).toBe(true)
    })
  });
});