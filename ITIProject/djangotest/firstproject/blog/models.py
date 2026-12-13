from django.db import models

# Create your models here.

class Post(models.Model):
    name = models.CharField(max_length=255)
    descrip = models.TextField()
    image = models.TextField()
    image2 = models.TextField(blank=True, null=True) # Text link field for second image
    image3 = models.TextField(blank=True, null=True)
    image4 = models.TextField(blank=True, null=True)
    category = models.CharField(max_length=100, default='')
    date_added = models.DateTimeField(auto_now_add=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    oldprice = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True ,default='')
    imgs = models.ImageField(upload_to='static/images/', default='static/images/default.jpg')
    imgs2 = models.ImageField(upload_to='static/images/', blank=True, null=True) # File upload for second image

    class Meta:
        ordering = ['-date_added'] 


class Comment(models.Model):
    post = models.ForeignKey(Post, related_name='comments', on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    email = models.EmailField()
    body = models.TextField()
    date_added = models.DateTimeField(auto_now_add=True)
    image = models.ImageField(upload_to='static/images/', default='static/images/default.jpg')

    class Meta:
        ordering = ['date_added']
